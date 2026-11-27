using Application.Common.Auth;
using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Practitioners.Responses;
using Domain.Entities;
using System.Security.Claims;

namespace Application.Features.Practitioners.Common;

internal static class PractitionerTokenFactory
{
    public static PractitionerAuthResponse Create(
        Practitioner practitioner,
        ITokenService tokenService)
    {
        var token = tokenService.GenerateToken(
        [
            new Claim(AuthClaims.ActorType, ActorTypes.Practitioner),
            new Claim(AuthClaims.PractitionerId, practitioner.Id.ToString()),
            new Claim(ClaimTypes.Name, practitioner.Name),
            new Claim(ClaimTypes.MobilePhone, practitioner.MobileNumber)
        ]);

        return new PractitionerAuthResponse(
            practitioner.Id,
            practitioner.Name,
            practitioner.Specialty,
            practitioner.MobileNumber,
            practitioner.Role,
            token.Token,
            token.ExpireTime);
    }
}
