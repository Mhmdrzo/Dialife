using Application.Features.Patients.Responses;
using Domain.Enums;

namespace Application.Features.Patients.Commands.RegisterPatient;

public sealed record RegisterPatientCommand(
    string FirstName,
    string LastName,
    string NationalCode,
    string MobileNumber,
    Gender Gender) : IRequest<ErrorOr<RequestOtpResponse>>;
