namespace Application.Features.Practitioners.Responses;

public sealed record PractitionerPatientResponse(
    Guid PatientId,
    string FirstName,
    string LastName,
    string MobileNumber,
    string? BirthDate,
    string? BloodGroup);
