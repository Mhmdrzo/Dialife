using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.Entities;
using Domain.ValueObjects;

namespace Application.Features.Patients.Commands.RegisterPatient;

public sealed class RegisterPatientCommandHandler(
    IDbContext dbContext,
    IOtpService otpService,
    ISmsAdapter smsAdapter)
{
    public async Task<ErrorOr<RequestOtpResponse>> Handle(
        RegisterPatientCommand command,
        CancellationToken cancellationToken)
    {
        var nationalCode = PatientIdentifiers.NormalizeNationalCode(command.NationalCode);

        if (!PatientIdentifiers.TryNormalizeMobile(command.MobileNumber, out var mobileNumber))
        {
            return Error.Validation("Mobile.Invalid", "شماره همراه معتبر نیست.");
        }

        var patientByNationalCode = await dbContext.Set<Patient>()
            .FirstOrDefaultAsync(
                patient => patient.NationalCode == nationalCode,
                cancellationToken);

        var patientByMobile = await dbContext.Set<Patient>()
            .FirstOrDefaultAsync(
                patient => patient.MobileNumber == mobileNumber,
                cancellationToken);

        if (patientByNationalCode is not null &&
            patientByNationalCode.MobileNumber != mobileNumber)
        {
            return Error.Conflict(
                "Patient.NationalCodeInUse",
                "این کد ملی قبلاً با شماره همراه دیگری ثبت شده است.");
        }

        if (patientByMobile is not null &&
            patientByMobile.NationalCode != nationalCode)
        {
            return Error.Conflict(
                "Patient.MobileInUse",
                "این شماره همراه قبلاً با کد ملی دیگری ثبت شده است.");
        }

        var patient = patientByNationalCode ?? patientByMobile;

        if (patient is not null)
        {
            if (patient.IsMobileVerified)
            {
                return Error.Conflict(
                    "Patient.AlreadyRegistered",
                    "شما قبلاً ثبت‌نام کرده‌اید. لطفاً وارد شوید.");
            }

            patient.UpdateProfile(
                command.FirstName.Trim(),
                command.LastName.Trim(),
                nationalCode,
                mobileNumber,
                command.Gender);
        }
        else
        {
            patient = new Patient(
                Guid.NewGuid(),
                command.FirstName.Trim(),
                command.LastName.Trim(),
                nationalCode,
                mobileNumber,
                command.Gender);

            dbContext.Set<Patient>().Add(patient);
        }

        await dbContext.SaveChangesAsync(cancellationToken);

        var otp = otpService.GenerateOtp(MobileNumber.Create(mobileNumber));

        await smsAdapter.SendAsync(
            mobileNumber,
            $"کد تایید دیالایف: {otp}");

        return new RequestOtpResponse(mobileNumber);
    }
}
