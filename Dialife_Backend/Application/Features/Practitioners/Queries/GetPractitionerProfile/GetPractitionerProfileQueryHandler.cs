using Application.Features.Practitioners.Common;
using Application.Features.Practitioners.Responses;
using Domain.Entities;

namespace Application.Features.Practitioners.Queries.GetPractitionerProfile;

public sealed class GetPractitionerProfileQueryHandler(
    IDbContext dbContext,
    ICurrentPractitionerProvider currentPractitionerProvider)
{
    public async Task<ErrorOr<PractitionerProfileResponse>> Handle(
        GetPractitionerProfileQuery query,
        CancellationToken cancellationToken)
    {
        var currentPractitioner = currentPractitionerProvider.GetCurrentPractitioner();

        var practitioner = await dbContext.Set<Practitioner>()
            .AsNoTracking()
            .FirstOrDefaultAsync(
                item => item.Id == currentPractitioner.PractitionerId,
                cancellationToken);

        if (practitioner is null)
        {
            return Error.NotFound(
                "Practitioner.NotFound",
                "حساب کادر درمان یافت نشد.");
        }

        return PractitionerProfileFactory.Create(practitioner);
    }
}
