using Contracts;
using ErrorOr;

namespace Api.Controllers;

[ApiController]
[Route("[controller]/[action]")]
public abstract class ApiController : ControllerBase
{
    protected readonly IRequestDispatcher Sender;

    protected ApiController(IRequestDispatcher sender)
    {
        Sender = sender;
    }

    // ======================================================
    // REQUESTS THAT RETURN ErrorOr<T>
    // ======================================================

    protected async Task<IActionResult> Send<T>(IRequest<ErrorOr<T>> request)
    {
        var result = await Sender.InvokeAsync(request);

        return result.Match(
            data => Ok(ApiResponse<T>.Success(data)),
            errors => ToProblem(errors)
        );
    }

    // ======================================================
    // REQUESTS THAT RETURN PLAIN OBJECTS
    // ======================================================

    protected async Task<IActionResult> Send<T>(IRequest<T> request)
    {
        var result = await Sender.InvokeAsync(request);

        return Ok(ApiResponse<T>.Success(result));
    }

    // ======================================================
    // ERROR HANDLING
    // ======================================================

    private ObjectResult ToProblem(List<Error> errors)
    {
        var statusCode = MapStatusCode(errors[0].Type);
        var messages = errors.Select(e => e.Description).ToList();

        return StatusCode(
            statusCode,
            ApiResponse<object>.Failure(messages)
        );
    }

    private static int MapStatusCode(ErrorType type) => type switch
    {
        ErrorType.NotFound => StatusCodes.Status404NotFound,
        ErrorType.Validation => StatusCodes.Status400BadRequest,
        ErrorType.Conflict => StatusCodes.Status409Conflict,
        ErrorType.Unauthorized => StatusCodes.Status401Unauthorized,
        ErrorType.Forbidden => StatusCodes.Status403Forbidden,
        _ => StatusCodes.Status500InternalServerError
    };
}
