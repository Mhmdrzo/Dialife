namespace Application.Features.Patients.Commands.SetPatientPassword;

public sealed class SetPatientPasswordCommandValidator : AbstractValidator<SetPatientPasswordCommand>
{
    public SetPatientPasswordCommandValidator()
    {
        RuleFor(command => command.Password)
            .NotEmpty()
            .WithMessage("رمز عبور الزامی است.")
            .MinimumLength(8)
            .WithMessage("رمز عبور باید حداقل ۸ کاراکتر باشد.")
            .MaximumLength(128)
            .WithMessage("رمز عبور نمی‌تواند بیشتر از ۱۲۸ کاراکتر باشد.");
    }
}
