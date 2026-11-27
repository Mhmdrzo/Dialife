using Domain.Enums;

namespace Domain.Entities;

/// <summary>
/// A food or drink item shown in the nutrition guide, categorized by how safe
/// it is for dialysis patients.
/// </summary>
public sealed class FoodSuggestion : AggregateRoot<Guid>
{
    public string Title { get; private set; } = null!;

    public FoodSuggestionTag Tag { get; private set; }

#pragma warning disable CS8618 // EF Core materializes entities through the private constructor.
    private FoodSuggestion()
    {
    }
#pragma warning restore CS8618

    public FoodSuggestion(Guid id, string title, FoodSuggestionTag tag)
    {
        Id = id;
        Title = title;
        Tag = tag;
    }

    public void Update(string title, FoodSuggestionTag tag)
    {
        Title = title;
        Tag = tag;
    }
}
