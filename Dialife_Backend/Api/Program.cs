using Api.Middlewares;
using Application;
using Infrastructure.Persistance.DbContexts;
using InfraStructure;
using Microsoft.EntityFrameworkCore;
using Serilog;
using Wolverine;

Log.Logger = new LoggerConfiguration()
    .WriteTo.Console()
    .CreateBootstrapLogger();

try
{
    Log.Information("Starting web host");

    var builder = WebApplication.CreateBuilder(args);

    builder.Host.UseSerilog((context, configuration) =>
        configuration.ReadFrom.Configuration(context.Configuration));

    builder.Host.UseWolverine(options =>
    {
        options.ApplicationAssembly = typeof(Application.DependencyInjection).Assembly;
        options.ServiceLocationPolicy = JasperFx.CodeGeneration.Model.ServiceLocationPolicy.AllowedButWarn;
    });

    builder.Services.AddHttpContextAccessor();

    builder.Services
        .AddApplication()
        .AddInfrastructure(builder.Configuration)
        .AddApi(builder.Configuration);

    var app = builder.Build();
    Log.Information("Web host built successfully");

    app.UseMiddleware<GlobalExceptionHandlingMiddleware>();

    app.UseSwagger();
    app.UseSwaggerUI();

    using (var scope = app.Services.CreateScope())
    {
        var db = scope.ServiceProvider.GetRequiredService<DialifeDbContext>();

        const int maxRetries = 5;
        var delay = TimeSpan.FromSeconds(5);

        var hasMigrations = db.Database.GetMigrations().Any();

        if (hasMigrations && db.Database.GetPendingMigrations().Any())
        {
            for (int attempt = 1; attempt <= maxRetries; attempt++)
            {
                try
                {
                    db.Database.Migrate();
                    Log.Information("Database migration applied successfully.");
                    break;
                }
                catch (Exception ex)
                {
                    Log.Warning(ex, "Migration attempt {Attempt} failed: {Message}", attempt, ex.Message);

                    if (attempt == maxRetries)
                    {
                        Log.Fatal("Could not connect to database after several retries.");
                        throw;
                    }

                    Log.Information("Waiting {DelaySeconds} seconds before retry...", delay.TotalSeconds);
                    Thread.Sleep(delay);
                }
            }
        }
    }

    app.UseOutputCache();
    app.UseCors("AllowAll");

    // In development the API is reached over plain HTTP (e.g. the frontend's
    // NEXT_PUBLIC_API_BASE_URL=http://localhost:5080). Redirecting to HTTPS here
    // makes the browser follow a cross-origin 307, which drops the Authorization
    // header and turns authenticated calls into 401s.
    if (!app.Environment.IsDevelopment())
    {
        app.UseHttpsRedirection();
    }

    app.UseAuthentication();
    app.UseAuthorization();
    app.UseStaticFiles();
    app.MapControllers();

    app.Run();
}
catch (Exception ex)
{
    Log.Fatal(ex, "Host terminated unexpectedly");
}
finally
{
    Log.CloseAndFlush();
}
