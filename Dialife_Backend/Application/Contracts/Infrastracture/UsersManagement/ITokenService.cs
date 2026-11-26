using Application.Common.Dtos.Auth;
using System.Security.Claims;

namespace Application.Contracts.Infrastracture.UsersManagement;

public interface ITokenService
{
    /// <summary>
    /// Issues a signed and encrypted JWT from the supplied claims.
    /// </summary>
    JwtTokenDto GenerateToken(IEnumerable<Claim> claims);
}
