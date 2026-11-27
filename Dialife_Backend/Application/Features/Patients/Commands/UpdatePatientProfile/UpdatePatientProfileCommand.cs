using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Commands.UpdatePatientProfile;

public sealed record UpdatePatientProfileCommand(
    string FirstName,
    string LastName,
    string? BirthDate,
    string? BloodGroup,
    string? Address) : IRequest<ErrorOr<PatientProfileResponse>>;
