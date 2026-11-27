using Application.Features.Practitioners.Responses;
using Domain.Enums;

namespace Application.Features.Practitioners.Commands.RegisterPractitioner;

public sealed record RegisterPractitionerCommand(
    string Name,
    string Specialty,
    string MobileNumber,
    string Password,
    PractitionerRoleType Role) : IRequest<ErrorOr<PractitionerAuthResponse>>;
