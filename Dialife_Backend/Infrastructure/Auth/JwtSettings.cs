namespace Infrastructure.Auth;

public class JwtSettings
{
#pragma warning disable CS8618 // Non-nullable field must contain a non-null value when exiting constructor. Consider adding the 'required' modifier or declaring as nullable.
    public string Issuer { get; set; }
    public string Audience { get; set; }
    public string SigningKey { get; set; }
    public string EncryptionKey { get; set; }
#pragma warning restore CS8618
    public int TokenLifetimeHours { get; set; }
}
