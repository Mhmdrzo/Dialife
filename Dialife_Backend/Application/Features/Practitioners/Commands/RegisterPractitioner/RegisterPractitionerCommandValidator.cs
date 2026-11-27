using Application.Features.Practitioners.Common;

namespace Application.Features.Practitioners.Commands.RegisterPractitioner;

public sealed class RegisterPractitionerCommandValidator : AbstractValidator<RegisterPractitionerCommand>
{
    public RegisterPractitionerCommandValidator()
    {
        RuleFor(command => command.Name)
            .NotEmpty()
            .WithMessage("نام الزامی است.")
            .MaximumLength(200)
            .WithMessage("نام نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد.");

        RuleFor(command => command.Specialty)
            .NotEmpty()
            .WithMessage("تخصص الزامی است.")
            .MaximumLength(200)
            .WithMessage("تخصص نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد.");

        RuleFor(command => command.MobileNumber)
            .Must(PractitionerIdentifiers.IsValidMobile)
            .WithMessage("شماره همراه معتبر نیست.");

        RuleFor(command => command.Password)
            .NotEmpty()
            .WithMessage("رمز عبور الزامی است.")
            .MinimumLength(8)
            .WithMessage("رمز عبور باید حداقل ۸ کاراکتر باشد.")
            .MaximumLength(128)
            .WithMessage("رمز عبور نمی‌تواند بیشتر از ۱۲۸ کاراکتر باشد.");

        RuleFor(command => command.Role)
            .IsInEnum()
            .WithMessage("نقش کادر درمان معتبر نیست.");
    }
}
