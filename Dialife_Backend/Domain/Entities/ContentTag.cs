namespace Domain.Entities;

/// <summary>
/// A reusable label that categorizes educational contents.
/// </summary>
public sealed class ContentTag : AggregateRoot<Guid>
{
    private readonly List<ContentInTag> _contentInTags = [];

    public string Name { get; private set; } = null!;

    public IReadOnlyCollection<ContentInTag> ContentInTags => _contentInTags;

#pragma warning disable CS8618 // EF Core materializes entities through the private constructor.
    private ContentTag()
    {
    }
#pragma warning restore CS8618

    public ContentTag(Guid id, string name)
    {
        Id = id;
        Name = name;
    }
}
