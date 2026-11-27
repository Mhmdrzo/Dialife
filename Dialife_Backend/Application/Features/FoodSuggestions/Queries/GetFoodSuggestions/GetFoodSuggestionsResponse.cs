using Domain.Enums;

namespace Application.Features.FoodSuggestions.Queries.GetFoodSuggestions;

public sealed record GetFoodSuggestionsResponse(
    Guid Id,
    string Title,
    FoodSuggestionTag Tag);
