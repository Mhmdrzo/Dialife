using Application.Common.Interfaces;
using Kavenegar;
using Microsoft.Extensions.Options;

namespace Infrastructure.Adapters.SmsAdapter;

public class KavenegarSmsAdapter(IOptions<KavenegarOptions> options) : ISmsAdapter
{
    private readonly KavenegarOptions _options = options.Value;

    public async Task SendAsync(string mobileNumber, string message)
    {
        var api = new KavenegarApi(_options.ApiKey);
        await api.Send(_options.Sender, mobileNumber, message);
    }
}
