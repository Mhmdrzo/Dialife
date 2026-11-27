using Application.Features.Patients.Responses;
using Domain.Enums;

namespace Application.Features.Patients.Commands.SetPatientPractitioner;

public sealed record SetPatientPractitionerCommand(
    PractitionerRoleType Role,
    Guid? PractitionerId) : IRequest<ErrorOr<PatientProfileResponse>>;
