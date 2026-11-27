using Application.Features.Practitioners.Responses;
using Domain.Entities;

namespace Application.Features.Practitioners.Queries.GetMyPatients;

public sealed class GetMyPatientsQueryHandler(
    IDbContext dbContext,
    ICurrentPractitionerProvider currentPractitionerProvider)
{
    public async Task<ErrorOr<List<PractitionerPatientResponse>>> Handle(
        GetMyPatientsQuery query,
        CancellationToken cancellationToken)
    {
        var currentPractitioner = currentPractitionerProvider.GetCurrentPractitioner();
        var practitionerId = currentPractitioner.PractitionerId;

        var patients = await dbContext.Set<Patient>()
            .AsNoTracking()
            .Where(patient =>
                patient.DoctorId == practitionerId ||
                patient.NurseId == practitionerId)
            .OrderBy(patient => patient.FirstName)
            .ThenBy(patient => patient.LastName)
            .Select(patient => new PractitionerPatientResponse(
                patient.Id,
                patient.FirstName,
                patient.LastName,
                patient.MobileNumber,
                patient.BirthDate,
                patient.BloodGroup))
            .ToListAsync(cancellationToken);

        return patients;
    }
}
