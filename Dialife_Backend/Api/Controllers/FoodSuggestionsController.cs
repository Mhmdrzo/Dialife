using Application.Features.FoodSuggestions.Queries.GetFoodSuggestions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.OutputCaching;

namespace Api.Controllers;

[AllowAnonymous]
public sealed class FoodSuggestionsController(IRequestDispatcher sender) : ApiController(sender)
{
    /// <summary>
    /// Returns every food suggestion. Filtering (search, tags) happens on the client.
    /// </summary>
    [HttpGet]
    [OutputCache(Duration = 900)]
    public Task<IActionResult> GetFoodSuggestions()
    {
        return Send(new GetFoodSuggestionsQuery());
    }
}
