using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Commands.RequestLoginOtp;

public sealed record RequestLoginOtpCommand(
    string Identifier) : IRequest<ErrorOr<RequestOtpResponse>>;
