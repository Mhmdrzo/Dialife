using Application.Features.Practitioners.Responses;

namespace Application.Features.Practitioners.Queries.GetPractitionerProfile;

public sealed record GetPractitionerProfileQuery : IRequest<ErrorOr<PractitionerProfileResponse>>;
