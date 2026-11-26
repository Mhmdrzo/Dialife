using Domain.ValueObjects;

namespace App.Tests.Domain;

public class MobileNumberTests
{
    [Theory]
    [InlineData("09121234567", "+989121234567")]
    [InlineData("9121234567", "+989121234567")]
    [InlineData("+989121234567", "+989121234567")]
    [InlineData("989121234567", "+989121234567")]
    public void Create_NormalizesIranianMobileNumber(string input, string expected)
    {
        var mobileNumber = MobileNumber.Create(input);

        Assert.Equal(expected, mobileNumber.NormalizedNumber);
    }

    [Theory]
    [InlineData("")]
    [InlineData("12345")]
    [InlineData("08121234567")]
    public void Create_RejectsInvalidNumbers(string input)
    {
        Assert.Throws<ArgumentException>(() => MobileNumber.Create(input));
    }

    [Fact]
    public void Equality_IsBasedOnNormalizedNumber()
    {
        var first = MobileNumber.Create("09121234567");
        var second = MobileNumber.Create("+989121234567");

        Assert.Equal(first, second);
    }
}
