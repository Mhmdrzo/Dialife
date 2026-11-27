using Domain.ValueObjects;

namespace Application.Features.Patients.Common;

public static class PatientIdentifiers
{
    public static string NormalizeNationalCode(string value)
    {
        return ToEnglishDigits(value)
            .Replace(" ", string.Empty)
            .Replace("-", string.Empty)
            .Trim();
    }

    public static bool IsValidNationalCode(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return false;
        }

        var digits = NormalizeNationalCode(value);

        if (digits.Length != 10 || !digits.All(char.IsAsciiDigit))
        {
            return false;
        }

        if (digits.Distinct().Count() == 1)
        {
            return false;
        }

        var sum = 0;

        for (var index = 0; index < 9; index++)
        {
            sum += (digits[index] - '0') * (10 - index);
        }

        var remainder = sum % 11;
        var checkDigit = digits[9] - '0';
        var expectedCheckDigit = remainder < 2 ? remainder : 11 - remainder;

        return checkDigit == expectedCheckDigit;
    }

    public static bool TryNormalizeMobile(string? value, out string normalized)
    {
        normalized = string.Empty;

        if (string.IsNullOrWhiteSpace(value))
        {
            return false;
        }

        var englishDigits = ToEnglishDigits(value);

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

    public static string ToEnglishDigits(string value)
    {
        return string.Create(value.Length, value, static (span, source) =>
        {
            for (var index = 0; index < source.Length; index++)
            {
                var character = source[index];

                span[index] = character switch
                {
                    >= '\u06F0' and <= '\u06F9' => (char)(character - '\u06F0' + '0'),
                    >= '\u0660' and <= '\u0669' => (char)(character - '\u0660' + '0'),
                    _ => character
                };
            }
        });
    }
}
