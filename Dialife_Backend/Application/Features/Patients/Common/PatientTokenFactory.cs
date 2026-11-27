using Application.Common.Auth;
using Application.Contracts.Infrastracture.UsersManagement;
using Application.Features.Patients.Responses;
using Domain.Entities;
using System.Security.Claims;

namespace Application.Features.Patients.Common;

internal static class PatientTokenFactory
{
    public static PatientAuthResponse Create(Patient patient, ITokenService tokenService)
    {
        var token = tokenService.GenerateToken(
        [
            new Claim(AuthClaims.ActorType, ActorTypes.User),
            new Claim(AuthClaims.UserId, patient.Id.ToString()),
            new Claim(ClaimTypes.Name, patient.NationalCode),
            new Claim(ClaimTypes.MobilePhone, patient.MobileNumber)
        ]);

        return new PatientAuthResponse(
            patient.Id,
            patient.FirstName,
            patient.LastName,
            patient.NationalCode,
            patient.MobileNumber,
            patient.Gender,
            patient.PasswordHash is not null,
            token.Token,
            token.ExpireTime);
    }
}
