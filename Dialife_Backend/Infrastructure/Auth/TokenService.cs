using Application.Common.Dtos.Auth;
using Application.Contracts.Infrastracture.UsersManagement;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Infrastructure.Auth;

public class TokenService(IOptions<JwtSettings> jwtSettings) : ITokenService
{
    private readonly JwtSettings _jwtSettings = jwtSettings.Value;

    public JwtTokenDto GenerateToken(IEnumerable<Claim> claims)
    {
        var secretKey = Encoding.UTF8.GetBytes(_jwtSettings.SigningKey);
        var signingCredentials = new SigningCredentials(
            new SymmetricSecurityKey(secretKey),
            SecurityAlgorithms.HmacSha256Signature);

        var encryptingCredentials = new EncryptingCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtSettings.EncryptionKey)),
            SecurityAlgorithms.Aes128KW,
            SecurityAlgorithms.Aes128CbcHmacSha256);

        var tokenHandler = new JwtSecurityTokenHandler();
        var expirationTime = DateTime.Now.AddHours(_jwtSettings.TokenLifetimeHours);

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Issuer = _jwtSettings.Issuer,
            Audience = _jwtSettings.Audience,
            Expires = expirationTime,
            SigningCredentials = signingCredentials,
            EncryptingCredentials = encryptingCredentials
        };

        var securityToken = tokenHandler.CreateToken(tokenDescriptor);

        return new JwtTokenDto
        {
            Token = tokenHandler.WriteToken(securityToken),
            ExpireTime = expirationTime
        };
    }
}
