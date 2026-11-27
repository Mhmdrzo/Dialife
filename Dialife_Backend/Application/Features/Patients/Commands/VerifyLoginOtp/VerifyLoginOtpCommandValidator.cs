namespace Application.Features.Patients.Commands.VerifyLoginOtp;

public sealed class VerifyLoginOtpCommandValidator : AbstractValidator<VerifyLoginOtpCommand>
{
    public VerifyLoginOtpCommandValidator()
    {
        RuleFor(command => command.Identifier)
            .NotEmpty()
            .WithMessage("کد ملی یا شماره همراه الزامی است.");

        RuleFor(command => command.Code)
            .NotEmpty()
            .WithMessage("کد تایید الزامی است.")
            .Matches(@"^\d{4,6}$")
            .WithMessage("کد تایید باید ۴ تا ۶ رقم باشد.");
    }
}
