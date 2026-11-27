namespace Application.Features.Patients.Commands.RequestLoginOtp;

public sealed class RequestLoginOtpCommandValidator : AbstractValidator<RequestLoginOtpCommand>
{
    public RequestLoginOtpCommandValidator()
    {
        RuleFor(command => command.Identifier)
            .NotEmpty()
            .WithMessage("کد ملی یا شماره همراه الزامی است.");
    }
}
