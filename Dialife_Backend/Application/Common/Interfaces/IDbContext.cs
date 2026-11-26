using Domain.Common;
using Microsoft.EntityFrameworkCore;

namespace Application.Common.Interfaces;

public interface IDbContext
{
    DbSet<T> Set<T>() where T : class, IEntity;
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);

    Task<int> ExecuteSqlInterpolatedAsync(FormattableString sql, CancellationToken cancellationToken = default);
}
