using Application.Features.Patients.Common;

namespace Application.Features.Patients.Commands.UpdatePatientProfile;

public sealed class UpdatePatientProfileCommandValidator : AbstractValidator<UpdatePatientProfileCommand>
{
    public UpdatePatientProfileCommandValidator()
    {
        RuleFor(command => command.FirstName)
            .NotEmpty()
            .WithMessage("نام الزامی است.")
            .MaximumLength(100)
            .WithMessage("نام نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد.");

        RuleFor(command => command.LastName)
            .NotEmpty()
            .WithMessage("نام خانوادگی الزامی است.")
            .MaximumLength(100)
            .WithMessage("نام خانوادگی نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد.");

        RuleFor(command => command.BirthDate)
            .Must(PatientProfileRules.IsValidBirthDate)
            .WithMessage("تاریخ تولد شمسی معتبر نیست و باید قبل از امروز باشد.");

        RuleFor(command => command.BloodGroup)
            .Must(PatientProfileRules.IsValidBloodGroup)
            .WithMessage("گروه خونی معتبر نیست.");

        RuleFor(command => command.Address)
            .MaximumLength(500)
            .WithMessage("آدرس نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد.");
    }
}
