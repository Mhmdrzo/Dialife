using Domain.Enums;

namespace Application.Features.Patients.Responses;

public sealed record PatientPractitionerResponse(
    Guid? PractitionerId,
    string Name,
    string? Specialty,
    string? MobileNumber,
    PractitionerRoleType? Role);
