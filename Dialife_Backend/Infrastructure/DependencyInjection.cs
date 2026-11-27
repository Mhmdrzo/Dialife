using Amazon.Runtime;
using Amazon.S3;
using Application.Common.Interfaces;
using Application.Contracts.Infrastracture.UsersManagement;
using Infrastructure.Adapters.SmsAdapter;
using Infrastructure.Auth;
using Infrastructure.Persistance.DbContexts;
using Infrastructure.Persistance.Interceptors;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace InfraStructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddPersistance(configuration)
            .AddMemoryCache()
            .AddJwtAuthentication(configuration)
            .AddSingletons();

        services.Configure<KavenegarOptions>(
            configuration.GetSection(KavenegarOptions.SectionName));
        services.AddSingleton<ISmsAdapter, KavenegarSmsAdapter>();

        return services;
    }

    private static IServiceCollection AddPersistance(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<DialifeDbContext>(options =>
            options.UseSqlServer(configuration.GetConnectionString("DialifeDbContext"),
                    builder => builder
                        .MigrationsAssembly(typeof(DialifeDbContext).Assembly.FullName)
                        .UseNetTopologySuite())
                .AddInterceptors(new SetCreatedAtInterceptor()));

        services.AddScoped<IDbContext, DialifeDbContext>();
        return services;
    }

    private static IServiceCollection AddJwtAuthentication(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<JwtSettings>(configuration.GetSection("Jwt"));

        var jwtSettings = new JwtSettings();
        configuration.GetSection("Jwt").Bind(jwtSettings);

        var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.SigningKey));
        var encryptionKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.EncryptionKey));

        services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = jwtSettings.Issuer,
                    ValidAudience = jwtSettings.Audience,
                    IssuerSigningKey = signingKey,
                    TokenDecryptionKeys = [encryptionKey],
                    ClockSkew = TimeSpan.Zero
                };
            });

        return services;
    }

    private static IServiceCollection AddSingletons(this IServiceCollection services)
    {
        services.AddSingleton<IOtpService, MemoryCacheOtpStore>();
        services.AddSingleton<ITokenService, TokenService>();
        services.AddSingleton<IPasswordHasher, Pbkdf2PasswordHasher>();

        return services;
    }
}
