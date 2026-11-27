using Domain.Entities;

namespace Infrastructure.Persistance.Configurations;

public sealed class PatientConfiguration : IEntityTypeConfiguration<Patient>
{
    public void Configure(EntityTypeBuilder<Patient> builder)
    {
        builder.ToTable("Patients");

        builder.HasKey(patient => patient.Id);

        builder.Property(patient => patient.FirstName)
            .IsRequired()
            .HasMaxLength(100);

        builder.Property(patient => patient.LastName)
            .IsRequired()
            .HasMaxLength(100);

        builder.Property(patient => patient.NationalCode)
            .IsRequired()
            .HasMaxLength(10);

        builder.Property(patient => patient.MobileNumber)
            .IsRequired()
            .HasMaxLength(13);

        builder.Property(patient => patient.Gender);

        builder.Property(patient => patient.BirthDate)
            .HasMaxLength(10);

        builder.Property(patient => patient.BloodGroup)
            .HasMaxLength(3);

        builder.Property(patient => patient.Address)
            .HasMaxLength(500);

        builder.Property(patient => patient.PasswordHash)
            .HasMaxLength(500);

        builder.Property(patient => patient.IsMobileVerified)
            .IsRequired();

        builder.Property(patient => patient.CreatedAt)
            .IsRequired();

        builder.HasOne(patient => patient.Doctor)
            .WithMany()
            .HasForeignKey(patient => patient.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(patient => patient.Nurse)
            .WithMany()
            .HasForeignKey(patient => patient.NurseId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasIndex(patient => patient.NationalCode)
            .IsUnique();

        builder.HasIndex(patient => patient.MobileNumber)
            .IsUnique();

        builder.HasIndex(patient => patient.DoctorId);

        builder.HasIndex(patient => patient.NurseId);
    }
}
