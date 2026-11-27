using Domain.Enums;

namespace Application.Features.Patients.Responses;

public sealed record PatientProfileResponse(
    Guid PatientId,
    string FirstName,
    string LastName,
    string NationalCode,
    string MobileNumber,
    Gender? Gender,
    string? BirthDate,
    string? BloodGroup,
    string? Address,
    bool HasPassword,
    PatientPractitionerResponse Doctor,
    PatientPractitionerResponse Nurse);
