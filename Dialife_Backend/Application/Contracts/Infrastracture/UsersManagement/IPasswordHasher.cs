namespace Application.Contracts.Infrastracture.UsersManagement;

/// <summary>
/// Low-level password hashing abstraction shared by identity flows.
/// </summary>
public interface IPasswordHasher
{
    string Hash(string password);
    bool Verify(string password, string passwordHash);
}
