using Domain.Enums;

namespace Application.Features.Practitioners.Responses;

public sealed record PractitionerAuthResponse(
    Guid PractitionerId,
    string Name,
    string Specialty,
    string MobileNumber,
    PractitionerRoleType Role,
    string Token,
    DateTime ExpireTime);
