using Application.Features.Patients.Common;

namespace Application.Features.Patients.Commands.RegisterPatient;

public sealed class RegisterPatientCommandValidator : AbstractValidator<RegisterPatientCommand>
{
    public RegisterPatientCommandValidator()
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

        RuleFor(command => command.NationalCode)
            .Must(PatientIdentifiers.IsValidNationalCode)
            .WithMessage("کد ملی معتبر نیست.");

        RuleFor(command => command.MobileNumber)
            .Must(PatientIdentifiers.IsValidMobile)
            .WithMessage("شماره همراه معتبر نیست.");

        RuleFor(command => command.Gender)
            .IsInEnum()
            .WithMessage("جنسیت را انتخاب کنید.");
    }
}
