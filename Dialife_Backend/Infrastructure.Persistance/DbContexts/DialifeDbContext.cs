using Application.Common.Interfaces;
using Domain.Common;
using Domain.Entities;

namespace Infrastructure.Persistance.DbContexts;

/// <summary>
/// Dialife database context.
/// Unlike Crooch, this context does not publish domain events after saving and
/// does not depend on the eventual-consistency middleware or the message bus.
/// </summary>
public class DialifeDbContext(DbContextOptions<DialifeDbContext> options) : DbContext(options), IDbContext
{
    public DbSet<Content> Contents => Set<Content>();

    public DbSet<ContentTag> ContentTags => Set<ContentTag>();

    public DbSet<ContentInTag> ContentInTags => Set<ContentInTag>();

    public DbSet<FoodSuggestion> FoodSuggestions => Set<FoodSuggestion>();

    public DbSet<Patient> Patients => Set<Patient>();

    public DbSet<Practitioner> Practitioners => Set<Practitioner>();

    public new DbSet<TEntity> Set<TEntity>() where TEntity : class, IEntity
    {
        return base.Set<TEntity>();
    }

    public async Task<int> ExecuteSqlInterpolatedAsync(FormattableString sql, CancellationToken cancellationToken = default)
    {
        return await Database.ExecuteSqlInterpolatedAsync(sql, cancellationToken);
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(DialifeDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
