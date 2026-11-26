using Domain.Entities;

namespace Infrastructure.Persistance.Configurations;

public sealed class ContentInTagConfiguration : IEntityTypeConfiguration<ContentInTag>
{
    public void Configure(EntityTypeBuilder<ContentInTag> builder)
    {
        builder.ToTable("ContentInTags", "Education");

        builder.HasKey(contentInTag => contentInTag.Id);

        builder.HasIndex(contentInTag => new
            {
                contentInTag.ContentId,
                contentInTag.ContentTagId
            })
            .IsUnique();
    }
}
