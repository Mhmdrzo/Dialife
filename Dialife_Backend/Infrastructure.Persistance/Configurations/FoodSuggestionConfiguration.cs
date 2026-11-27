using Domain.Entities;
using Domain.Enums;

namespace Infrastructure.Persistance.Configurations;

public sealed class FoodSuggestionConfiguration : IEntityTypeConfiguration<FoodSuggestion>
{
    public void Configure(EntityTypeBuilder<FoodSuggestion> builder)
    {
        builder.ToTable("FoodSuggestions", "Nutrition");

        builder.HasKey(foodSuggestion => foodSuggestion.Id);

        builder.Property(foodSuggestion => foodSuggestion.Title)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(foodSuggestion => foodSuggestion.Tag)
            .IsRequired();

        builder.HasIndex(foodSuggestion => foodSuggestion.Tag);

        // Initial guide entries. The admin write endpoints are intentionally not
        // implemented yet, so these seed the list the mobile app reads.
        builder.HasData(
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e01"),
                Title = "سیب‌زمینی، مرغ آب‌پز و سفیده تخم‌مرغ",
                Tag = FoodSuggestionTag.Allowed
            },
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e02"),
                Title = "خیار و سیب شیرین درختی",
                Tag = FoodSuggestionTag.Allowed
            },
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e03"),
                Title = "برنج کته سفید و نان بدون سبوس",
                Tag = FoodSuggestionTag.Allowed
            },
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e04"),
                Title = "انگور، گیلاس و آلبالو",
                Tag = FoodSuggestionTag.Allowed
            },
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e05"),
                Title = "موز و آب‌پرتقال طبیعی",
                Tag = FoodSuggestionTag.WithCaution
            },
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e06"),
                Title = "سیب‌زمینی آب‌پز (حتماً آبکش‌شده)",
                Tag = FoodSuggestionTag.WithCaution
            },
            new
            {
                Id = Guid.Parse("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e07"),
                Title = "گوجه‌فرنگی و رب گوجه",
                Tag = FoodSuggestionTag.WithCaution
            });
    }
}
