namespace Application.Common.Auth;

/// <summary>
/// Claim names shared by the Dialife token issuers.
/// </summary>
public static class AuthClaims
{
    public const string ActorType = "actor_type";
    public const string UserId = "userId";
    public const string PractitionerId = "practitionerId";
}

public static class ActorTypes
{
    public const string User = "user";
    public const string Practitioner = "practitioner";
}

public static class AuthPolicies
{
    public const string User = "User";
    public const string Practitioner = "Practitioner";
}
