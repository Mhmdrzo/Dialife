namespace Application.Features.Patients.Commands.SetPatientPractitioner;

public sealed class SetPatientPractitionerCommandValidator
    : AbstractValidator<SetPatientPractitionerCommand>
{
    public SetPatientPractitionerCommandValidator()
    {
        RuleFor(command => command.Role)
            .IsInEnum()
            .WithMessage("نقش کادر درمان معتبر نیست.");
    }
}
