using System.ComponentModel.DataAnnotations;
using System.Text.RegularExpressions;

namespace Domain.ValueObjects;

public partial class MobileNumber : ValueObject
{
    public static readonly byte MaxLength = 13;

    // Normalized E.164 format
#pragma warning disable CS8618
    public string NormalizedNumber { get; private set; }
#pragma warning restore CS8618

    /// <summary>
    /// Creates a MobileNumber value object for Iranian phone numbers.
    /// </summary>
    /// <param name="phoneNumber">The phone number string to validate and normalize.</param>
    /// <returns>A new MobileNumber instance.</returns>
    /// <exception cref="ArgumentException">Thrown if the phone number is null, empty, or not a valid Iranian mobile number format.</exception>
    public static MobileNumber Create(string phoneNumber)
    {
        if (string.IsNullOrWhiteSpace(phoneNumber))
        {
            throw new ArgumentException("Phone number cannot be null or whitespace.", nameof(phoneNumber));
        }

        string cleanedNumber = phoneNumber.Replace(" ", "").Replace("-", "").Replace("(", "").Replace(")", "");

        if (!IranianMobileNumberRegex().IsMatch(cleanedNumber))
        {
            throw new ArgumentException($"Invalid Iranian mobile number format: '{phoneNumber}'.", nameof(phoneNumber));
        }

        // Normalize to E.164 format (+98xxxxxxxxxx)
        string normalized;
        if (cleanedNumber.StartsWith("+98"))
        {
            normalized = cleanedNumber;
        }
        else if (cleanedNumber.StartsWith("989"))
        {
            normalized = "+" + cleanedNumber;
        }
        else if (cleanedNumber.StartsWith("09"))
        {
            normalized = string.Concat("+98", cleanedNumber.AsSpan(1));
        }
        else if (cleanedNumber.StartsWith('9'))
        {
            normalized = "+98" + cleanedNumber;
        }
        else
        {
            throw new ArgumentException($"Unexpected format after cleaning and validation: '{cleanedNumber}'. Input was '{phoneNumber}'.", nameof(phoneNumber));
        }

        // Should be +98 followed by 10 digits = 13 chars total
        if (normalized.Length != MaxLength)
        {
            throw new ArgumentException($"Normalized number length is incorrect. Expected 13 characters for +98xxxxxxxxxx, got '{normalized}' from '{phoneNumber}'.", nameof(phoneNumber));
        }

        return new MobileNumber
        {
            NormalizedNumber = normalized,
        };
    }

    public static bool IsValid(string phoneNumber)
    {
        try
        {
            _ = Create(phoneNumber);
            return true;
        }
        catch
        {
            return false;
        }
    }

    public override IEnumerable<object?> GetEqualityComponents()
    {
        yield return NormalizedNumber;
    }

    public override string ToString()
    {
        return NormalizedNumber;
    }

    [GeneratedRegex(@"^(\+?98|0)?9\d{9}$", RegexOptions.Compiled)]
    private static partial Regex IranianMobileNumberRegex();
}
