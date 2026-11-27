using Application.Features.Practitioners.Common;

namespace Application.Features.Practitioners.Commands.LoginPractitioner;

public sealed class LoginPractitionerCommandValidator : AbstractValidator<LoginPractitionerCommand>
{
    public LoginPractitionerCommandValidator()
    {
        RuleFor(command => command.MobileNumber)
            .Must(PractitionerIdentifiers.IsValidMobile)
            .WithMessage("شماره همراه معتبر نیست.");

        RuleFor(command => command.Password)
            .NotEmpty()
            .WithMessage("رمز عبور الزامی است.");
    }
}
