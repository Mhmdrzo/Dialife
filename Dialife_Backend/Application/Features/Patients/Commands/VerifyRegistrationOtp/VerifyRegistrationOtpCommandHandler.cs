using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.Entities;
using Domain.ValueObjects;

namespace Application.Features.Patients.Commands.VerifyRegistrationOtp;

public sealed class VerifyRegistrationOtpCommandHandler(
    IDbContext dbContext,
    IOtpService otpService,
    ITokenService tokenService)
{
    public async Task<ErrorOr<PatientAuthResponse>> Handle(
        VerifyRegistrationOtpCommand command,
        CancellationToken cancellationToken)
    {
        if (!PatientIdentifiers.TryNormalizeMobile(command.MobileNumber, out var mobileNumber))
        {
            return Error.Validation("Mobile.Invalid", "شماره همراه معتبر نیست.");
        }

        var otpResult = otpService.ValidateOtp(
            MobileNumber.Create(mobileNumber),
            command.Code);

        if (otpResult.IsError)
        {
            return otpResult.Errors;
        }

        var patient = await dbContext.Set<Patient>()
            .FirstOrDefaultAsync(
                item => item.MobileNumber == mobileNumber,
                cancellationToken);

        if (patient is null)
        {
            return Error.NotFound(
                "Patient.NotFound",
                "حساب کاربری با این شماره همراه یافت نشد.");
        }

        patient.MarkMobileVerified();
        await dbContext.SaveChangesAsync(cancellationToken);

        return PatientTokenFactory.Create(patient, tokenService);
    }
}
