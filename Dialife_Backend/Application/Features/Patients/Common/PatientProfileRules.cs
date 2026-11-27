using System.Globalization;

namespace Application.Features.Patients.Common;

public static class PatientProfileRules
{
    public static readonly IReadOnlySet<string> AllowedBloodGroups =
        new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "A+",
            "A-",
            "B+",
            "B-",
            "AB+",
            "AB-",
            "O+",
            "O-"
        };

    public static string? NormalizeBirthDate(string? birthDate)
    {
        if (string.IsNullOrWhiteSpace(birthDate))
        {
            return null;
        }

        var normalized = PatientIdentifiers.ToEnglishDigits(birthDate)
            .Replace('-', '/')
            .Replace('.', '/')
            .Trim();

        var parts = normalized.Split(
            '/',
            StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

        if (parts.Length != 3 ||
            !int.TryParse(parts[0], out var year) ||
            !int.TryParse(parts[1], out var month) ||
            !int.TryParse(parts[2], out var day))
        {
            return normalized;
        }

        return $"{year:D4}/{month:D2}/{day:D2}";
    }

    public static bool IsValidBirthDate(string? birthDate)
    {
        if (string.IsNullOrWhiteSpace(birthDate))
        {
            return true;
        }

        var normalized = NormalizeBirthDate(birthDate);

        if (normalized is null)
        {
            return true;
        }

        var parts = normalized.Split('/');

        if (parts.Length != 3 ||
            !int.TryParse(parts[0], out var year) ||
            !int.TryParse(parts[1], out var month) ||
            !int.TryParse(parts[2], out var day))
        {
            return false;
        }

        if (year < 1200 || year > 1500)
        {
            return false;
        }

        try
        {
            var calendar = new PersianCalendar();
            var date = calendar.ToDateTime(year, month, day, 0, 0, 0, 0);

            return date < DateTime.Today;
        }
        catch (ArgumentOutOfRangeException)
        {
            return false;
        }
    }

    public static bool IsValidBloodGroup(string? bloodGroup)
    {
        return string.IsNullOrWhiteSpace(bloodGroup) ||
               AllowedBloodGroups.Contains(bloodGroup.Trim());
    }

    public static string? NormalizeBloodGroup(string? bloodGroup)
    {
        return string.IsNullOrWhiteSpace(bloodGroup)
            ? null
            : bloodGroup.Trim().ToUpperInvariant();
    }
}
