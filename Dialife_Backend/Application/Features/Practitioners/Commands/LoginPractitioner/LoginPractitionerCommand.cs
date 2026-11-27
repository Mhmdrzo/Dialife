using Application.Features.Practitioners.Responses;

namespace Application.Features.Practitioners.Commands.LoginPractitioner;

public sealed record LoginPractitionerCommand(
    string MobileNumber,
    string Password) : IRequest<ErrorOr<PractitionerAuthResponse>>;
