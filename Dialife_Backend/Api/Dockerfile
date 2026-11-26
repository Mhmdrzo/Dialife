FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Use the repository NuGet configuration and pin the SDK version
COPY ["NuGet.Config", "./"]
COPY ["NuGet.Config", "/root/.nuget/NuGet/NuGet.Config"]
COPY ["global.json", "./"]

# Copy solution and all project files
COPY ["Dialife.sln", "./"]
COPY ["Api/Api.csproj", "Api/"]
COPY ["Application/Application.csproj", "Application/"]
COPY ["Contracts/Contracts.csproj", "Contracts/"]
COPY ["Domain/Domain.csproj", "Domain/"]
COPY ["CrossCuttings/CrossCuttings.csproj", "CrossCuttings/"]
COPY ["Infrastructure/Infrastructure.csproj", "Infrastructure/"]
COPY ["Infrastructure.Persistance/Infrastructure.Persistance.csproj", "Infrastructure.Persistance/"]

# Restore dependencies
RUN dotnet restore "Api/Api.csproj"

# Copy the rest of the source code
COPY . .

# Build and publish
WORKDIR /src/Api
RUN dotnet publish "Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base

# Magick.NET (ImageMagick) requires OpenMP on Linux
RUN apt-get update \
    && apt-get install -y --no-install-recommends libgomp1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
EXPOSE 8080

ENV ASPNETCORE_HTTP_PORTS=8080
ENV ASPNETCORE_URLS=http://+:8080
ENV DOTNET_RUNNING_IN_CONTAINER=true

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
# Serilog writes to a relative "Logs" folder, make sure it exists and is writable
RUN mkdir -p /app/Logs
ENTRYPOINT ["dotnet", "Api.dll"]
