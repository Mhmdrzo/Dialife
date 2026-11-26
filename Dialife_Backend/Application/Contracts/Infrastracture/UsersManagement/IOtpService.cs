using Domain.ValueObjects;

namespace Application.Contracts.Infrastracture.UsersManagement;

public interface IOtpService
{
    string GenerateOtp(MobileNumber phoneNumber);
    ErrorOr<Success> ValidateOtp(MobileNumber phoneNumber, string otp);
}
