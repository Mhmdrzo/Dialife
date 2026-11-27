using Domain.Enums;

namespace Domain.Entities;

/// <summary>
/// A dialysis practitioner account. A practitioner is either a doctor or a nurse.
/// </summary>
public sealed class Practitioner : AggregateRoot<Guid>, IHasCreationTime
{
    public string Name { get; private set; } = null!;

    public string Specialty { get; private set; } = null!;

    public string MobileNumber { get; private set; } = null!;

    public string PasswordHash { get; private set; } = null!;

    public PractitionerRoleType Role { get; private set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;

#pragma warning disable CS8618 // EF Core materializes entities through the private constructor.
    private Practitioner()
    {
    }
#pragma warning restore CS8618

    public Practitioner(
        Guid id,
        string name,
        string specialty,
        string mobileNumber,
        PractitionerRoleType role,
        string passwordHash)
    {
        Id = id;
        Role = role;
        PasswordHash = passwordHash;
        UpdateProfile(name, specialty, mobileNumber);
    }

    public void UpdateProfile(string name, string specialty, string mobileNumber)
    {
        Name = name;
        Specialty = specialty;
        MobileNumber = mobileNumber;
    }

    public void SetPassword(string passwordHash)
    {
        PasswordHash = passwordHash;
    }
}
