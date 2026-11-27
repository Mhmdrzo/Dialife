using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Commands.LoginPatient;

public sealed class LoginPatientCommandHandler(
    IDbContext dbContext,
    IPasswordHasher passwordHasher,
    ITokenService tokenService)
{
    public async Task<ErrorOr<PatientAuthResponse>> Handle(
        LoginPatientCommand command,
        CancellationToken cancellationToken)
    {
        var patient = await PatientLookup.FindByNationalCodeOrMobileAsync(
            dbContext,
            command.Identifier,
            cancellationToken);

        if (patient is null || !patient.IsMobileVerified)
        {
            return Error.Unauthorized(
                "Patient.InvalidCredentials",
                "کد ملی یا رمز عبور نادرست است.");
        }

        if (string.IsNullOrWhiteSpace(patient.PasswordHash))
        {
            return Error.Validation(
                "Patient.PasswordNotSet",
                "برای این حساب رمز عبور تنظیم نشده است. با کد یک‌بار مصرف وارد شوید.");
        }

        if (!passwordHasher.Verify(command.Password, patient.PasswordHash))
        {
            return Error.Unauthorized(
                "Patient.InvalidCredentials",
                "کد ملی یا رمز عبور نادرست است.");
        }

        return PatientTokenFactory.Create(patient, tokenService);
    }
}
