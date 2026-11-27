using Application.Common.Interfaces;
using Kavenegar;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Infrastructure.Adapters.SmsAdapter;

public class KavenegarSmsAdapter(
    IOptions<KavenegarOptions> options,
    ILogger<KavenegarSmsAdapter> logger) : ISmsAdapter
{
    private readonly KavenegarOptions _options = options.Value;

    public async Task SendAsync(string mobileNumber, string message)
    {
        await Task.CompletedTask;
        //if (string.IsNullOrWhiteSpace(_options.ApiKey) ||
        //    string.IsNullOrWhiteSpace(_options.Sender))
        //{
        //    logger.LogWarning(
        //        "Kavenegar is not configured. SMS to {MobileNumber} was skipped.",
        //        mobileNumber);

        //    return;
        //}

        //var api = new KavenegarApi(_options.ApiKey);
        //await api.Send(_options.Sender, mobileNumber, message);
    }
}
