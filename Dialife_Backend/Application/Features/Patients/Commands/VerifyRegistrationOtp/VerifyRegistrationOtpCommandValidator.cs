using Application.Features.Patients.Common;

namespace Application.Features.Patients.Commands.VerifyRegistrationOtp;

public sealed class VerifyRegistrationOtpCommandValidator : AbstractValidator<VerifyRegistrationOtpCommand>
{
    public VerifyRegistrationOtpCommandValidator()
    {
        RuleFor(command => command.MobileNumber)
            .Must(PatientIdentifiers.IsValidMobile)
            .WithMessage("شماره همراه معتبر نیست.");

        RuleFor(command => command.Code)
            .NotEmpty()
            .WithMessage("کد تایید الزامی است.")
            .Matches(@"^\d{4,6}$")
            .WithMessage("کد تایید باید ۴ تا ۶ رقم باشد.");
    }
}
