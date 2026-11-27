using Application.Features.Patients.Common;
using Application.Features.Patients.Responses;
using Domain.Entities;

namespace Application.Features.Patients.Queries.GetPatientProfile;

public sealed class GetPatientProfileQueryHandler(
    IDbContext dbContext,
    ICurrentUserProvider currentUserProvider)
{
    public async Task<ErrorOr<PatientProfileResponse>> Handle(
        GetPatientProfileQuery query,
        CancellationToken cancellationToken)
    {
        var currentUser = currentUserProvider.GetCurrentUser();

        var patient = await dbContext.Set<Patient>()
            .AsNoTracking()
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

        return PatientProfileFactory.Create(patient);
    }
}
