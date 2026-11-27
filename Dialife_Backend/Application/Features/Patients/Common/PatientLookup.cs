using Domain.Entities;

namespace Application.Features.Patients.Common;

internal static class PatientLookup
{
    public static async Task<Patient?> FindByNationalCodeOrMobileAsync(
        IDbContext dbContext,
        string identifier,
        CancellationToken cancellationToken)
    {
        var nationalCode = PatientIdentifiers.NormalizeNationalCode(identifier);

        var patient = await dbContext.Set<Patient>()
            .FirstOrDefaultAsync(
                item => item.NationalCode == nationalCode,
                cancellationToken);

        if (patient is not null)
        {
            return patient;
        }

        if (!PatientIdentifiers.TryNormalizeMobile(identifier, out var mobileNumber))
        {
            return null;
        }

        return await dbContext.Set<Patient>()
            .FirstOrDefaultAsync(
                item => item.MobileNumber == mobileNumber,
                cancellationToken);
    }
}
