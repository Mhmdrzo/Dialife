namespace Application.Common.Dtos.Auth;

public class CurrentPractitioner(Guid practitionerId)
{
    public Guid PractitionerId { get; set; } = practitionerId;
}
