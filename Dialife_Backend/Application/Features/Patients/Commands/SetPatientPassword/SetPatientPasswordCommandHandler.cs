using Application.Contracts.Infrastracture.UsersManagement;
using Domain.Entities;

namespace Application.Features.Patients.Commands.SetPatientPassword;

public sealed class SetPatientPasswordCommandHandler(
    IDbContext dbContext,
    ICurrentUserProvider currentUserProvider,
    IPasswordHasher passwordHasher)
{
    public async Task<ErrorOr<Success>> Handle(
        SetPatientPasswordCommand command,
        CancellationToken cancellationToken)
    {
        var currentUser = currentUserProvider.GetCurrentUser();

        var patient = await dbContext.Set<Patient>()
            .FirstOrDefaultAsync(
                item => item.Id == currentUser.UserId,
                cancellationToken);

        if (patient is null)
        {
            return Error.NotFound(
                "Patient.NotFound",
                "حساب کاربری یافت نشد.");
        }

        patient.SetPassword(passwordHasher.Hash(command.Password));
        await dbContext.SaveChangesAsync(cancellationToken);

        return Result.Success;
    }
}
