namespace Domain.Entities;

/// <summary>
/// An educational article that can be read from the education section.
/// </summary>
public sealed class Content : AggregateRoot<Guid>, IHasCreationTime
{
    private readonly List<ContentInTag> _contentInTags = [];

    public string Title { get; private set; } = null!;

    public string Text { get; private set; } = null!;

    public DateTime CreatedAt { get; set; } = DateTime.Now;

    public IReadOnlyCollection<ContentInTag> ContentInTags => _contentInTags;

#pragma warning disable CS8618 // EF Core materializes entities through the private constructor.
    private Content()
    {
    }
#pragma warning restore CS8618

    public Content(Guid id, string title, string text)
    {
        Id = id;
        Title = title;
        Text = text;
    }

    public void Update(string title, string text)
    {
        Title = title;
        Text = text;
    }
}
