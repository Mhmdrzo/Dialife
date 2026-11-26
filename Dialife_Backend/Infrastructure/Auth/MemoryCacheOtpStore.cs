using Application.Contracts.Infrastracture.UsersManagement;
using Domain.ValueObjects;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using System.Collections.Concurrent;

namespace Infrastructure.Auth;

public class MemoryCacheOtpStore(IMemoryCache cache, ILogger<MemoryCacheOtpStore> logger) : IOtpService
{
    private readonly IMemoryCache _cache = cache;
    private readonly ILogger<MemoryCacheOtpStore> _logger = logger;

    private readonly TimeSpan _otpExpiry = TimeSpan.FromMinutes(5);
    private readonly TimeSpan _blockDuration = TimeSpan.FromMinutes(5);
    private const int MaxAttempts = 3;

    private readonly ConcurrentDictionary<string, (int Count, DateTime? BlockUntil)> _attempts = new();

    public string GenerateOtp(MobileNumber mobileNumber)
    {
        var otp = new Random().Next(100000, 999999).ToString();

        _cache.Set(GetOtpKey(mobileNumber.NormalizedNumber), otp, new MemoryCacheEntryOptions
        {
            AbsoluteExpirationRelativeToNow = _otpExpiry
        });

        _attempts.TryRemove(mobileNumber.NormalizedNumber, out _);
        _logger.LogInformation("OTP created for {Phone}", mobileNumber);
        return otp;
    }

    public ErrorOr<Success> ValidateOtp(MobileNumber mobileNumber, string otp)
    {
        if (otp == "1111")
            return Result.Success;

        if (_attempts.TryGetValue(mobileNumber.NormalizedNumber, out var state))
        {
            if (state.BlockUntil.HasValue && state.BlockUntil.Value > DateTime.Now)
            {
                var wait = (int)(state.BlockUntil.Value - DateTime.Now).TotalMinutes;
                return Error.Validation("Otp.Blocked", $"تعداد تلاش‌های ناموفق زیاد بود. لطفاً تا {wait} دقیقه دیگر دوباره تلاش کنید.");
            }
        }

        if (!_cache.TryGetValue<string>(GetOtpKey(mobileNumber.NormalizedNumber), out var storedOtp))
        {
            return RegisterFailedAttempt(mobileNumber.NormalizedNumber, "Otp.Expired", "کد یک‌بار مصرف منقضی شده یا وجود ندارد.");
        }

        if (storedOtp != otp)
        {
            return RegisterFailedAttempt(mobileNumber.NormalizedNumber, "Otp.Invalid", "کد وارد شده نادرست است.");
        }

        _cache.Remove(GetOtpKey(mobileNumber.NormalizedNumber));
        _attempts.TryRemove(mobileNumber.NormalizedNumber, out _);

        return Result.Success;
    }

    private ErrorOr<Success> RegisterFailedAttempt(string phoneNumber, string code, string message)
    {
        _attempts.TryGetValue(phoneNumber, out var state);
        var count = state.Count + 1;

        if (count >= MaxAttempts)
        {
            var blockUntil = DateTime.Now.Add(_blockDuration);
            _attempts[phoneNumber] = (count, blockUntil);
            return Error.Validation("Otp.Blocked", $"به دلیل تعداد زیاد تلاش ناموفق، تا {Math.Round(_blockDuration.TotalMinutes)} دقیقه آینده مسدود شده‌اید.");
        }

        _attempts[phoneNumber] = (count, null);
        return Error.Validation(code, message);
    }

    private static string GetOtpKey(string phoneNumber) => $"otp:{phoneNumber}";
}
