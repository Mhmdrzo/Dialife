using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.ValueObjects;

namespace Application.Features.Patients.Commands.RequestLoginOtp;

public sealed class RequestLoginOtpCommandHandler(
    IDbContext dbContext,
    IOtpService otpService,
    ISmsAdapter smsAdapter)
{
    public async Task<ErrorOr<RequestOtpResponse>> Handle(
        RequestLoginOtpCommand command,
        CancellationToken cancellationToken)
    {
        var patient = await PatientLookup.FindByNationalCodeOrMobileAsync(
            dbContext,
            command.Identifier,
            cancellationToken);

        if (patient is null)
        {
            return Error.NotFound(
                "Patient.NotFound",
                "حسابی با این مشخصات یافت نشد.");
        }

        if (!patient.IsMobileVerified)
        {
            return Error.Validation(
                "Patient.MobileNotVerified",
                "شماره همراه شما هنوز تایید نشده است. لطفاً ثبت‌نام را کامل کنید.");
        }

        var otp = otpService.GenerateOtp(MobileNumber.Create(patient.MobileNumber));

        await smsAdapter.SendAsync(
            patient.MobileNumber,
            $"کد تایید دیالایف: {otp}");

        return new RequestOtpResponse(patient.MobileNumber);
    }
}
