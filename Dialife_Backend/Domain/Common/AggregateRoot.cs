namespace Domain.Common;

public interface IAggregateRoot
{
}

public abstract class AggregateRoot<T> : Entity<T>, IAggregateRoot
{
    protected AggregateRoot() : base()
    {
    }
}
