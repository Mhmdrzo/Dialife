namespace Application.Common.Dtos.Auth;

public class JwtTokenDto
{
    public required string Token { get; set; }
    public DateTime ExpireTime { get; set; }
}
