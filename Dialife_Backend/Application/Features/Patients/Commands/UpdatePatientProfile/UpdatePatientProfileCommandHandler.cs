using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.Entities;

namespace Application.Features.Patients.Commands.UpdatePatientProfile;

public sealed class UpdatePatientProfileCommandHandler(
    IDbContext dbContext,
    ICurrentUserProvider currentUserProvider)
{
    public async Task<ErrorOr<PatientProfileResponse>> Handle(
        UpdatePatientProfileCommand command,
        CancellationToken cancellationToken)
    {
        var currentUser = currentUserProvider.GetCurrentUser();

        var patient = await dbContext.Set<Patient>()
            .Include(item => item.Doctor)
            .Include(item => item.Nurse)
            .FirstOrDefaultAsync(
                item => item.Id == currentUser.UserId,
                cancellationToken);

        if (patient is null)
        {
            return Error.NotFound(
                "Patient.NotFound",
                "حساب کاربری یافت نشد.");
        }

        patient.UpdatePersonalInfo(
            command.FirstName.Trim(),
            command.LastName.Trim(),
            PatientProfileRules.NormalizeBirthDate(command.BirthDate),
            PatientProfileRules.NormalizeBloodGroup(command.BloodGroup),
            string.IsNullOrWhiteSpace(command.Address)
                ? null
                : command.Address.Trim());

        await dbContext.SaveChangesAsync(cancellationToken);

        return PatientProfileFactory.Create(patient);
    }
}
