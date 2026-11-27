using Application.Common.Auth;
using Application.Features.Patients.Commands.LoginPatient;
using Application.Features.Patients.Commands.RegisterPatient;
using Application.Features.Patients.Commands.RequestLoginOtp;
using Application.Features.Patients.Commands.SetPatientPassword;
using Application.Features.Patients.Commands.SetPatientPractitioner;
using Application.Features.Patients.Commands.UpdatePatientProfile;
using Application.Features.Patients.Commands.VerifyLoginOtp;
using Application.Features.Patients.Commands.VerifyRegistrationOtp;
using Application.Features.Patients.Queries.GetPatientProfile;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers;

public sealed class PatientsController(IRequestDispatcher sender) : ApiController(sender)
{
    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> Register(RegisterPatientCommand command)
    {
        return Send(command);
    }

    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> VerifyRegistration(VerifyRegistrationOtpCommand command)
    {
        return Send(command);
    }

    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> Login(LoginPatientCommand command)
    {
        return Send(command);
    }

    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> RequestLoginOtp(RequestLoginOtpCommand command)
    {
        return Send(command);
    }

    [AllowAnonymous]
    [HttpPost]
    public Task<IActionResult> VerifyLoginOtp(VerifyLoginOtpCommand command)
    {
        return Send(command);
    }

    [Authorize(Policy = AuthPolicies.User)]
    [HttpGet]
    public Task<IActionResult> GetProfile()
    {
        return Send(new GetPatientProfileQuery());
    }

    [Authorize(Policy = AuthPolicies.User)]
    [HttpPost]
    public Task<IActionResult> UpdateProfile(UpdatePatientProfileCommand command)
    {
        return Send(command);
    }

    [Authorize(Policy = AuthPolicies.User)]
    [HttpPost]
    public Task<IActionResult> SetPassword(SetPatientPasswordCommand command)
    {
        return Send(command);
    }

    [Authorize(Policy = AuthPolicies.User)]
    [HttpPost]
    public Task<IActionResult> SetPractitioner(SetPatientPractitionerCommand command)
    {
        return Send(command);
    }
}
