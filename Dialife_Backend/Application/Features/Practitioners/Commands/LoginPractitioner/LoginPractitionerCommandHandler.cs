using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Practitioners.Common;
using Application.Features.Practitioners.Responses;
using Domain.Entities;

namespace Application.Features.Practitioners.Commands.LoginPractitioner;

public sealed class LoginPractitionerCommandHandler(
    IDbContext dbContext,
    IPasswordHasher passwordHasher,
    ITokenService tokenService)
{
    public async Task<ErrorOr<PractitionerAuthResponse>> Handle(
        LoginPractitionerCommand command,
        CancellationToken cancellationToken)
    {
        if (!PractitionerIdentifiers.TryNormalizeMobile(command.MobileNumber, out var mobileNumber))
        {
            return Error.Unauthorized(
                "Practitioner.InvalidCredentials",
                "شماره همراه یا رمز عبور نادرست است.");
        }

        var practitioner = await dbContext.Set<Practitioner>()
            .FirstOrDefaultAsync(
                item => item.MobileNumber == mobileNumber,
                cancellationToken);

        if (practitioner is null ||
            !passwordHasher.Verify(command.Password, practitioner.PasswordHash))
        {
            return Error.Unauthorized(
                "Practitioner.InvalidCredentials",
                "شماره همراه یا رمز عبور نادرست است.");
        }

        return PractitionerTokenFactory.Create(practitioner, tokenService);
    }
}
