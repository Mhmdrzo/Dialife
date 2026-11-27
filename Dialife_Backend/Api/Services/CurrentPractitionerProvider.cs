using Application.Common.Auth;
using Application.Common.Dtos.Auth;
using Application.Common.Interfaces;
using System.Security.Claims;

namespace Api.Services;

public class CurrentPractitionerProvider(IHttpContextAccessor httpContextAccessor) : ICurrentPractitionerProvider
{
    public CurrentPractitioner GetCurrentPractitioner()
    {
        var id = GetClaimValues(AuthClaims.PractitionerId)
            .Select(Guid.Parse)
            .First();

        return new CurrentPractitioner(practitionerId: id);
    }

    public CurrentPractitioner? GetCurrentPractitionerOrNull()
    {
        if (httpContextAccessor.HttpContext == null)
            return null;

        var claimValues = GetClaimValues(AuthClaims.PractitionerId);
        if (claimValues.Count == 0)
            return null;

        if (Guid.TryParse(claimValues[0], out var id))
        {
            return new CurrentPractitioner(practitionerId: id);
        }

        return null;
    }

    private List<string> GetClaimValues(string claimType)
    {
        return [.. httpContextAccessor.HttpContext!.User.Claims
            .Where(claim => claim.Type == claimType)
            .Select(claim => claim.Value)];
    }
}
