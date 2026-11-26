using Application.Common.Auth;
using Application.Common.Dtos.Auth;
using Application.Common.Interfaces;
using System.Security.Claims;

namespace Api.Services;

public class CurrentUserProvider(IHttpContextAccessor httpContextAccessor) : ICurrentUserProvider
{
    public CurrentUser GetCurrentUser()
    {
        var id = GetClaimValues(AuthClaims.UserId)
            .Select(Guid.Parse)
            .First();

        return new CurrentUser(userId: id);
    }

    public CurrentUser? GetCurrentUserOrNull()
    {
        if (httpContextAccessor.HttpContext == null)
            return null;

        var claimValues = GetClaimValues(AuthClaims.UserId);
        if (claimValues.Count == 0)
            return null;

        if (Guid.TryParse(claimValues[0], out var id))
        {
            return new CurrentUser(userId: id);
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
