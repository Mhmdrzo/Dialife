namespace Infrastructure.Adapters.SmsAdapter;

public class KavenegarOptions
{
    public const string SectionName = "Kavenegar";

    public string ApiKey { get; set; } = string.Empty;
    public string Sender { get; set; } = string.Empty;
}
