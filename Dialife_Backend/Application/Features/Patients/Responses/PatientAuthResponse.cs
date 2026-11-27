using Domain.Enums;

namespace Application.Features.Patients.Responses;

public sealed record PatientAuthResponse(
    Guid PatientId,
    string FirstName,
    string LastName,
    string NationalCode,
    string MobileNumber,
    Gender? Gender,
    bool HasPassword,
    string Token,
    DateTime ExpireTime);
