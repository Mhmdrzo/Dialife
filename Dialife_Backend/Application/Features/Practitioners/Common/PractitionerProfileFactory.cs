using Application.Features.Practitioners.Responses;
using Domain.Entities;

namespace Application.Features.Practitioners.Common;

internal static class PractitionerProfileFactory
{
    public static PractitionerProfileResponse Create(Practitioner practitioner)
    {
        return new PractitionerProfileResponse(
            practitioner.Id,
            practitioner.Name,
            practitioner.Specialty,
            practitioner.MobileNumber,
            practitioner.Role);
    }
}
