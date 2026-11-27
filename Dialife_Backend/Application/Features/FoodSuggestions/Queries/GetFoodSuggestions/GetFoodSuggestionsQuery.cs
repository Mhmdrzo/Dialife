namespace Application.Features.FoodSuggestions.Queries.GetFoodSuggestions;

public sealed record GetFoodSuggestionsQuery
    : IRequest<ErrorOr<List<GetFoodSuggestionsResponse>>>;
