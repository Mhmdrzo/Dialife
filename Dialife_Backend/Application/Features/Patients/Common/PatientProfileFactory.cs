using Application.Features.Patients.Responses;
using Domain.Entities;

namespace Application.Features.Patients.Common;

internal static class PatientProfileFactory
{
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
            patient.PasswordHash is not null);
    }
}
