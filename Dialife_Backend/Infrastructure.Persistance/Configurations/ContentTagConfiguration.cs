using Domain.Entities;

namespace Infrastructure.Persistance.Configurations;

public sealed class ContentTagConfiguration : IEntityTypeConfiguration<ContentTag>
{
    public void Configure(EntityTypeBuilder<ContentTag> builder)
    {
        builder.ToTable("ContentTags", "Education");

        builder.HasKey(tag => tag.Id);

        builder.Property(tag => tag.Name)
            .IsRequired()
            .HasMaxLength(100);

        builder.HasIndex(tag => tag.Name)
            .IsUnique();

        builder.HasMany(tag => tag.ContentInTags)
            .WithOne(contentInTag => contentInTag.ContentTag)
            .HasForeignKey(contentInTag => contentInTag.ContentTagId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
