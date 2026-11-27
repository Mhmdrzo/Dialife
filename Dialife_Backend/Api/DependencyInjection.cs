using Api.Services;
using Application.Common.Auth;
using Application.Common.Interfaces;
using Microsoft.OpenApi;
using System.Text.Json.Serialization;

namespace InfraStructure;

public static class DependencyInjection
{
    private static IServiceCollection AddSwagger(this IServiceCollection services)
    {
        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new OpenApiInfo { Title = "Dialife API", Version = "v1" });

            c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
            {
                Description = "JWT Authorization header using the Bearer scheme. Example: 'Bearer {token}'",
                Name = "Authorization",
                In = ParameterLocation.Header,
                Type = SecuritySchemeType.ApiKey,
                Scheme = "Bearer"
            });

            c.AddSecurityRequirement(document => new OpenApiSecurityRequirement
            {
                [new OpenApiSecuritySchemeReference("Bearer", document)] = []
            });
        });

        return services;
    }

    public static IServiceCollection AddCorsConfig(this IServiceCollection services)
    {
        services.AddCors(options =>
        {
            options.AddPolicy("AllowAll", policy =>
            {
                policy
                    .AllowAnyOrigin()
                    .AllowAnyMethod()
                    .AllowAnyHeader();
            });
        });

        return services;
    }

    public static IServiceCollection AddApi(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddCorsConfig();
        services
            .AddControllers()
            .AddJsonOptions(options =>
                options.JsonSerializerOptions.Converters.Add(
                    new JsonStringEnumConverter()));
        services.AddEndpointsApiExplorer();
        services.AddSwagger();
        services.AddOutputCache();

        services.AddHttpContextAccessor();
        services.AddScoped<ICurrentUserProvider, CurrentUserProvider>();
        services.AddScoped<ICurrentPractitionerProvider, CurrentPractitionerProvider>();

        services.AddAuthorizationBuilder()
            .AddPolicy(AuthPolicies.User, policy =>
                policy.RequireAssertion(context =>
                {
                    var actorType = context.User.FindFirst(AuthClaims.ActorType)?.Value;

                    return actorType == ActorTypes.User
                        && context.User.HasClaim(claim => claim.Type == AuthClaims.UserId);
                }))
            .AddPolicy(AuthPolicies.Practitioner, policy =>
                policy.RequireAssertion(context =>
                {
                    var actorType = context.User.FindFirst(AuthClaims.ActorType)?.Value;

                    return actorType == ActorTypes.Practitioner
                        && context.User.HasClaim(claim => claim.Type == AuthClaims.PractitionerId);
                }));

        return services;
    }
}
