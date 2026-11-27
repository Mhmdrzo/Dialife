using Domain.Entities;
using Domain.Enums;

namespace Infrastructure.Persistance.Configurations;

public sealed class PractitionerConfiguration : IEntityTypeConfiguration<Practitioner>
{
    public void Configure(EntityTypeBuilder<Practitioner> builder)
    {
        builder.ToTable("Practitioners");

        builder.HasKey(practitioner => practitioner.Id);

        builder.Property(practitioner => practitioner.Name)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(practitioner => practitioner.Specialty)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(practitioner => practitioner.MobileNumber)
            .IsRequired()
            .HasMaxLength(13);

        builder.Property(practitioner => practitioner.PasswordHash)
            .IsRequired()
            .HasMaxLength(500);

        builder.Property(practitioner => practitioner.Role)
            .IsRequired();

        builder.Property(practitioner => practitioner.CreatedAt)
            .IsRequired();

        builder.HasIndex(practitioner => practitioner.MobileNumber)
            .IsUnique();
    }
}
