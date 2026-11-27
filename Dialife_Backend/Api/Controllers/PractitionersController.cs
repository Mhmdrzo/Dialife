using Application.Common.Auth;
using Application.Features.Practitioners.Commands.LoginPractitioner;
using Application.Features.Practitioners.Commands.RegisterPractitioner;
using Application.Features.Practitioners.Queries.GetMyPatients;
using Application.Features.Practitioners.Queries.GetPractitionerProfile;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers;

public sealed class PractitionersController(IRequestDispatcher sender) : ApiController(sender)
{
    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> Register(RegisterPractitionerCommand command)
    {
        return Send(command);
    }

    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> Login(LoginPractitionerCommand command)
    {
        return Send(command);
    }

    [Authorize(Policy = AuthPolicies.Practitioner)]
    [HttpGet]
    public Task<IActionResult> GetProfile()
    {
        return Send(new GetPractitionerProfileQuery());
    }

    [Authorize(Policy = AuthPolicies.Practitioner)]
    [HttpGet]
    public Task<IActionResult> GetMyPatients()
    {
        return Send(new GetMyPatientsQuery());
    }
}
