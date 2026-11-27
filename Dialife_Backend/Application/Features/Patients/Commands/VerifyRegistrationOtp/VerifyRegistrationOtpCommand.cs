using Application.Features.Patients.Responses;

namespace Application.Features.Patients.Commands.VerifyRegistrationOtp;

public sealed record VerifyRegistrationOtpCommand(
    string MobileNumber,
    string Code) : IRequest<ErrorOr<PatientAuthResponse>>;
