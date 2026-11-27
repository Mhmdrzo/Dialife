using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.ValueObjects;

namespace Application.Features.Patients.Commands.VerifyLoginOtp;

public sealed class VerifyLoginOtpCommandHandler(
    IDbContext dbContext,
    IOtpService otpService,
    ITokenService tokenService)
{
    public async Task<ErrorOr<PatientAuthResponse>> Handle(
        VerifyLoginOtpCommand command,
        CancellationToken cancellationToken)
    {
        var patient = await PatientLookup.FindByNationalCodeOrMobileAsync(
            dbContext,
            command.Identifier,
            cancellationToken);

        if (patient is null || !patient.IsMobileVerified)
        {
            return Error.NotFound(
                "Patient.NotFound",
                "حسابی با این مشخصات یافت نشد.");
        }

        var otpResult = otpService.ValidateOtp(
            MobileNumber.Create(patient.MobileNumber),
            command.Code);

        if (otpResult.IsError)
        {
            return otpResult.Errors;
        }

        return PatientTokenFactory.Create(patient, tokenService);
    }
}
