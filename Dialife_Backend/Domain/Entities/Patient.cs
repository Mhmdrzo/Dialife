using Domain.Enums;

namespace Domain.Entities;

/// <summary>
/// A dialysis patient account.
/// </summary>
public sealed class Patient : AggregateRoot<Guid>, IHasCreationTime
{
    public string FirstName { get; private set; } = null!;

    public string LastName { get; private set; } = null!;

    public string NationalCode { get; private set; } = null!;

    public string MobileNumber { get; private set; } = null!;

    public Gender? Gender { get; private set; }

    public string? BirthDate { get; private set; }

    public string? BloodGroup { get; private set; }

    public string? Address { get; private set; }

    public string? PasswordHash { get; private set; }

    public bool IsMobileVerified { get; private set; }

    public Guid? DoctorId { get; private set; }

    public Guid? NurseId { get; private set; }

    public Practitioner? Doctor { get; private set; }

    public Practitioner? Nurse { get; private set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;

#pragma warning disable CS8618 // EF Core materializes entities through the private constructor.
    private Patient()
    {
    }
#pragma warning restore CS8618

    public Patient(
        Guid id,
        string firstName,
        string lastName,
        string nationalCode,
        string mobileNumber,
        Gender gender)
    {
        Id = id;
        UpdateProfile(firstName, lastName, nationalCode, mobileNumber, gender);
    }

    public void UpdateProfile(
        string firstName,
        string lastName,
        string nationalCode,
        string mobileNumber,
        Gender gender)
    {
        FirstName = firstName;
        LastName = lastName;
        NationalCode = nationalCode;
        MobileNumber = mobileNumber;
        Gender = gender;
    }

    public void UpdatePersonalInfo(
        string firstName,
        string lastName,
        string? birthDate,
        string? bloodGroup,
        string? address)
    {
        FirstName = firstName;
        LastName = lastName;
        BirthDate = birthDate;
        BloodGroup = bloodGroup;
        Address = address;
    }

    public void MarkMobileVerified()
    {
        IsMobileVerified = true;
    }

    public void SetPassword(string passwordHash)
    {
        PasswordHash = passwordHash;
    }

    public void AssignDoctor(Practitioner? doctor)
    {
        Doctor = doctor;
        DoctorId = doctor?.Id;
    }

    public void AssignNurse(Practitioner? nurse)
    {
        Nurse = nurse;
        NurseId = nurse?.Id;
    }
}
