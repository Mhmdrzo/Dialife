using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers;

[AllowAnonymous]
public class StartController(IHostEnvironment hostEnvironment, IRequestDispatcher sender) : ApiController(sender)
{
    [HttpGet]
    public IActionResult Index()
    {
        return Ok($"Welcome to Dialife.Api in {hostEnvironment.EnvironmentName} mode. {DateTime.Now}");
    }
}
