namespace Domain.Common;

public interface IEntity
{
}

public abstract class Entity<T> : IEntity
{
#pragma warning disable CS8618
    public T Id { get; init; }
#pragma warning restore CS8618

    public override bool Equals(object? obj)
    {
        if (ReferenceEquals(this, obj)) return true;

        if (obj is null || obj.GetType() != GetType()) return false;

        var other = obj as Entity<T>;
        return Equals(Id, other!.Id);
    }

    public override int GetHashCode()
    {
        return Id!.GetHashCode();
    }
}
