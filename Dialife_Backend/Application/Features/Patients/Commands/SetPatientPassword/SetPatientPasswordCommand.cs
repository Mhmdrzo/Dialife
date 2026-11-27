namespace Application.Features.Patients.Commands.SetPatientPassword;

public sealed record SetPatientPasswordCommand(
    string Password) : IRequest<ErrorOr<Success>>;
