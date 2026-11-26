using Domain.Entities;

namespace Infrastructure.Persistance.Configurations;

public sealed class ContentConfiguration : IEntityTypeConfiguration<Content>
{
    public void Configure(EntityTypeBuilder<Content> builder)
    {
        builder.ToTable("Contents", "Education");

        builder.HasKey(content => content.Id);

        builder.Property(content => content.Title)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(content => content.Text)
            .IsRequired();

        builder.Property(content => content.CreatedAt)
            .IsRequired();

        builder.HasIndex(content => content.CreatedAt);

        builder.HasMany(content => content.ContentInTags)
            .WithOne(contentInTag => contentInTag.Content)
            .HasForeignKey(contentInTag => contentInTag.ContentId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
