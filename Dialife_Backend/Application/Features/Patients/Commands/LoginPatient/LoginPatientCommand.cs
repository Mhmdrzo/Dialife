using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Commands.LoginPatient;

public sealed record LoginPatientCommand(
    string Identifier,
    string Password) : IRequest<ErrorOr<PatientAuthResponse>>;
