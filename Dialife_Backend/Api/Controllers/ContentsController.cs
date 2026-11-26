using Application.Features.Contents.Queries.GetContentDetail;
using Application.Features.Contents.Queries.GetContentsList;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers;

[AllowAnonymous]
public sealed class ContentsController(IRequestDispatcher sender) : ApiController(sender)
{
    /// <summary>
    /// Returns the list of educational contents.
    /// </summary>
    [HttpGet]
    public Task<IActionResult> GetContents()
    {
        return Send(new GetContentsListQuery());
    }

    /// <summary>
    /// Returns a single educational content with its full text.
    /// </summary>
    [HttpGet("{id:guid}")]
    public Task<IActionResult> GetContent(Guid id)
    {
        return Send(new GetContentDetailQuery(id));
    }
}
