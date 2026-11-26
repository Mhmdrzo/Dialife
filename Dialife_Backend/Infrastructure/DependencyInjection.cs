using Amazon.Runtime;
using Amazon.S3;
using Application.Common.Interfaces;
using Application.Contracts.Infrastracture.UsersManagement;
using Infrastructure.Adapters.SmsAdapter;
using Infrastructure.Auth;
using Infrastructure.FileStorage;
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
            .AddSingletons()
            .AddFileStorage(configuration)
            .AddImageProcessor(configuration)
            .AddSmsProvider(configuration);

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

    private static IServiceCollection AddFileStorage(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<S3Options>(configuration.GetSection("S3"));

        services.AddSingleton<IAmazonS3>(sp =>
        {
            var options = sp.GetRequiredService<IOptions<S3Options>>().Value;

            var config = new AmazonS3Config
            {
                ServiceURL = options.Endpoint,
                ForcePathStyle = true,
                // AWS SDK v4 enables flexible checksums by default, which some
                // S3-compatible servers (e.g. SeaweedFS) do not support.
                RequestChecksumCalculation = RequestChecksumCalculation.WHEN_REQUIRED,
                ResponseChecksumValidation = ResponseChecksumValidation.WHEN_REQUIRED
            };

            var creds = new BasicAWSCredentials(options.AccessKey, options.SecretKey);
            return new AmazonS3Client(creds, config);
        });

        services.AddSingleton<IFileStorage, S3FileStorage>();

        return services;
    }

    private static IServiceCollection AddImageProcessor(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<Infrastructure.Services.ImageOptimizerOptions>(configuration.GetSection("ImageOptimization"));
        services.AddSingleton<IImageOptimizer, Infrastructure.Services.ImageOptimizer>();

        return services;
    }

    private static IServiceCollection AddSmsProvider(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<KavenegarOptions>(configuration.GetSection(KavenegarOptions.SectionName));
        services.AddScoped<ISmsAdapter, KavenegarSmsAdapter>();

        return services;
    }
}
