using Application.Features.Patients.Common;
using Domain.ValueObjects;

namespace Application.Features.Practitioners.Common;

public static class PractitionerIdentifiers
{
    public static bool TryNormalizeMobile(string? value, out string normalized)
    {
        normalized = string.Empty;

        if (string.IsNullOrWhiteSpace(value))
        {
            return false;
        }

        var englishDigits = PatientIdentifiers.ToEnglishDigits(value);

        if (!MobileNumber.IsValid(englishDigits))
        {
            return false;
        }

        normalized = MobileNumber.Create(englishDigits).NormalizedNumber;
        return true;
    }

    public static bool IsValidMobile(string? value)
    {
        return TryNormalizeMobile(value, out _);
    }
}
