using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.Entities;
using Domain.Enums;

namespace Application.Features.Patients.Commands.SetPatientPractitioner;

public sealed class SetPatientPractitionerCommandHandler(
    IDbContext dbContext,
    ICurrentUserProvider currentUserProvider)
{
    public async Task<ErrorOr<PatientProfileResponse>> Handle(
        SetPatientPractitionerCommand command,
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

        if (command.PractitionerId is null)
        {
            if (command.Role == PractitionerRoleType.Doctor)
            {
                patient.AssignDoctor(null);
            }
            else
            {
                patient.AssignNurse(null);
            }

            await dbContext.SaveChangesAsync(cancellationToken);

            return PatientProfileFactory.Create(patient);
        }

        var practitioner = await dbContext.Set<Practitioner>()
            .FirstOrDefaultAsync(
                item => item.Id == command.PractitionerId,
                cancellationToken);

        if (practitioner is null)
        {
            return Error.NotFound(
                "Practitioner.NotFound",
                "کادر درمان مورد نظر یافت نشد.");
        }

        if (practitioner.Role != command.Role)
        {
            return Error.Validation(
                "Practitioner.RoleMismatch",
                command.Role == PractitionerRoleType.Doctor
                    ? "کادر درمان انتخاب‌شده پزشک نیست."
                    : "کادر درمان انتخاب‌شده پرستار نیست.");
        }

        if (command.Role == PractitionerRoleType.Doctor)
        {
            patient.AssignDoctor(practitioner);
        }
        else
        {
            patient.AssignNurse(practitioner);
        }

        await dbContext.SaveChangesAsync(cancellationToken);

        return PatientProfileFactory.Create(patient);
    }
}
