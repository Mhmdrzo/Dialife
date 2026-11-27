using Domain.Entities;

namespace Application.Features.FoodSuggestions.Queries.GetFoodSuggestions;

public sealed class GetFoodSuggestionsQueryHandler(IDbContext dbContext)
{
    public async Task<ErrorOr<List<GetFoodSuggestionsResponse>>> Handle(
        GetFoodSuggestionsQuery query,
        CancellationToken cancellationToken)
    {
        return await dbContext.Set<FoodSuggestion>()
            .AsNoTracking()
            .OrderBy(foodSuggestion => foodSuggestion.Tag)
            .ThenBy(foodSuggestion => foodSuggestion.Title)
            .Select(foodSuggestion => new GetFoodSuggestionsResponse(
                foodSuggestion.Id,
                foodSuggestion.Title,
                foodSuggestion.Tag))
            .ToListAsync(cancellationToken);
    }
}
