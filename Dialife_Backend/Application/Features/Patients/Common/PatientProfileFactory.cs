using Application.Features.Patients.Responses;
using Domain.Entities;

namespace Application.Features.Patients.Common;

internal static class PatientProfileFactory
{
    private const string UnknownPractitionerName = "نامشخص";

    public static PatientProfileResponse Create(Patient patient)
    {
        return new PatientProfileResponse(
            patient.Id,
            patient.FirstName,
            patient.LastName,
            patient.NationalCode,
            patient.MobileNumber,
            patient.Gender,
            patient.BirthDate,
            patient.BloodGroup,
            patient.Address,
            patient.PasswordHash is not null,
            CreatePractitioner(patient.Doctor),
            CreatePractitioner(patient.Nurse));
    }

    private static PatientPractitionerResponse CreatePractitioner(Practitioner? practitioner)
    {
        return practitioner is null
            ? new PatientPractitionerResponse(
                null,
                UnknownPractitionerName,
                null,
                null,
                null)
            : new PatientPractitionerResponse(
                practitioner.Id,
                practitioner.Name,
                practitioner.Specialty,
                practitioner.MobileNumber,
                practitioner.Role);
    }
}
