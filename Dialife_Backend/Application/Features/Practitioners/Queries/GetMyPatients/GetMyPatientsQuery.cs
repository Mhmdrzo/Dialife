using Application.Features.Practitioners.Responses;

namespace Application.Features.Practitioners.Queries.GetMyPatients;

public sealed record GetMyPatientsQuery : IRequest<ErrorOr<List<PractitionerPatientResponse>>>;
