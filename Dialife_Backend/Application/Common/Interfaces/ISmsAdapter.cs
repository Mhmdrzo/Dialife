namespace Application.Common.Interfaces;

/// <summary>
/// Sends SMS messages via a concrete SMS provider implementation.
/// </summary>
public interface ISmsAdapter
{
    /// <summary>
    /// Sends a text message to the specified mobile number.
    /// </summary>
    /// <param name="mobileNumber">The recipient phone number, in international format.</param>
    /// <param name="message">The message body.</param>
    Task SendAsync(string mobileNumber, string message);
}
