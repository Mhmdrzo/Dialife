namespace Application.Features.Patients.Commands.LoginPatient;

public sealed class LoginPatientCommandValidator : AbstractValidator<LoginPatientCommand>
{
    public LoginPatientCommandValidator()
    {
        RuleFor(command => command.Identifier)
            .NotEmpty()
            .WithMessage("کد ملی یا شماره همراه الزامی است.");

        RuleFor(command => command.Password)
            .NotEmpty()
            .WithMessage("رمز عبور الزامی است.");
    }
}
