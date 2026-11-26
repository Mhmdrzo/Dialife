using Application.Common.Dtos.Auth;

namespace Application.Common.Interfaces;

public interface ICurrentUserProvider
{
    CurrentUser GetCurrentUser();
    CurrentUser? GetCurrentUserOrNull();
}
