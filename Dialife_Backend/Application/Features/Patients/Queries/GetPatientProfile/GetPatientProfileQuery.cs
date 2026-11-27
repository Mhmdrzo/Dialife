using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Queries.GetPatientProfile;

public sealed record GetPatientProfileQuery : IRequest<ErrorOr<PatientProfileResponse>>;
