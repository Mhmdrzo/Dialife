using Domain.Enums;

namespace Application.Features.Practitioners.Responses;

public sealed record PractitionerProfileResponse(
    Guid PractitionerId,
    string Name,
    string Specialty,
    string MobileNumber,
    PractitionerRoleType Role);
