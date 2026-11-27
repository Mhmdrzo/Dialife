using Application.Common.Dtos.Auth;

namespace Application.Common.Interfaces;

public interface ICurrentPractitionerProvider
{
    CurrentPractitioner GetCurrentPractitioner();
    CurrentPractitioner? GetCurrentPractitionerOrNull();
}
