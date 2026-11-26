namespace Application.Common.Dtos.Auth;

public class CurrentUser(Guid userId)
{
    public Guid UserId { get; set; } = userId;
}
