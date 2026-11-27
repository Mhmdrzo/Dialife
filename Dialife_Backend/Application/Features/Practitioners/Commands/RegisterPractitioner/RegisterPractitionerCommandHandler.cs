using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Practitioners.Common;
using Application.Features.Practitioners.Responses;
using Domain.Entities;

namespace Application.Features.Practitioners.Commands.RegisterPractitioner;

public sealed class RegisterPractitionerCommandHandler(
    IDbContext dbContext,
    IPasswordHasher passwordHasher,
    ITokenService tokenService)
{
    public async Task<ErrorOr<PractitionerAuthResponse>> Handle(
        RegisterPractitionerCommand command,
        CancellationToken cancellationToken)
    {
        if (!PractitionerIdentifiers.TryNormalizeMobile(command.MobileNumber, out var mobileNumber))
        {
            return Error.Validation("Mobile.Invalid", "شماره همراه معتبر نیست.");
        }

        var existingPractitioner = await dbContext.Set<Practitioner>()
            .FirstOrDefaultAsync(
                practitioner => practitioner.MobileNumber == mobileNumber,
                cancellationToken);

        if (existingPractitioner is not null)
        {
            return Error.Conflict(
                "Practitioner.MobileInUse",
                "این شماره همراه قبلاً برای یک کادر درمان ثبت شده است.");
        }

        var practitioner = new Practitioner(
            Guid.NewGuid(),
            command.Name.Trim(),
            command.Specialty.Trim(),
            mobileNumber,
            command.Role,
            passwordHasher.Hash(command.Password));

        dbContext.Set<Practitioner>().Add(practitioner);
        await dbContext.SaveChangesAsync(cancellationToken);

        return PractitionerTokenFactory.Create(practitioner, tokenService);
    }
}
