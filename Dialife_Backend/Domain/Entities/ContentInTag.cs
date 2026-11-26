namespace Domain.Entities;

/// <summary>
/// Join entity between <see cref="Content"/> and <see cref="ContentTag"/>.
/// </summary>
public sealed class ContentInTag : Entity<Guid>
{
    public Guid ContentId { get; private set; }

    public Content Content { get; private set; } = null!;

    public Guid ContentTagId { get; private set; }

    public ContentTag ContentTag { get; private set; } = null!;

#pragma warning disable CS8618 // EF Core materializes entities through the private constructor.
    private ContentInTag()
    {
    }
#pragma warning restore CS8618

    public ContentInTag(Guid id, Guid contentId, Guid contentTagId)
    {
        Id = id;
        ContentId = contentId;
        ContentTagId = contentTagId;
    }
}
