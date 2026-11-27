using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Commands.VerifyLoginOtp;

public sealed record VerifyLoginOtpCommand(
    string Identifier,
    string Code) : IRequest<ErrorOr<PatientAuthResponse>>;
