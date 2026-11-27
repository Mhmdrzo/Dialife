# Dialife Backend

Clean-architecture ASP.NET Core backend scaffold for Dialife.

The solution follows the same project/folder structure and package set as the
Crooch backend, **without** the eventual-consistency mechanism.

## Projects

| Project | Purpose |
| --- | --- |
| `Api` | ASP.NET Core host, controllers, middleware, MCP tools |
| `Application` | Use cases, CQRS-style requests, abstractions, DTOs |
| `Contracts` | Shared API response and integration-event contracts |
| `CrossCuttings` | Cross-cutting helpers and shared strings |
| `Domain` | Entities, value objects, enums, domain events |
| `Infrastructure` | Auth, SMS, file storage, image processing |
| `Infrastructure.Persistance` | EF Core DbContext, configurations, migrations |
| `App.Tests` | Unit/integration tests |

## Stack

- .NET 10
- ASP.NET Core + Swagger
- WolverineFx (in-process request dispatch)
- ErrorOr
- FluentValidation
- EF Core 10 + SQL Server (NetTopologySuite)
- Serilog
- JWT bearer authentication
- S3-compatible file storage (SeaweedFS in Docker)
- Magick.NET image optimization
- ModelContextProtocol (MCP endpoint at `/mcp`)

## Getting started

```bash
dotnet restore
dotnet build
dotnet run --project Api
```

Swagger: `http://localhost:5080/swagger`

## Docker

```bash
docker compose up --build
```

Swagger: `http://localhost:44359/swagger/index.html`

Health check: `http://localhost:44359/Start/Index`

## Educational contents

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/Contents/GetContents` | List of educational contents with tags and a short summary |
| `GET` | `/Contents/GetContent/{id}` | Full text of one educational content |

The education tables are created by the `AddEducationContents` migration.

## Patient authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/Patients/Register` | Register a patient and send an OTP to the mobile number |
| `POST` | `/Patients/VerifyRegistration` | Verify the registration OTP and return a JWT |
| `POST` | `/Patients/Login` | Sign in with national code or mobile number and password |
| `POST` | `/Patients/RequestLoginOtp` | Send a login OTP to a registered patient |
| `POST` | `/Patients/VerifyLoginOtp` | Verify the login OTP and return a JWT |
| `POST` | `/Patients/SetPassword` | Set or change the password for the authenticated patient |
| `GET` | `/Patients/GetProfile` | Get the authenticated patient's profile |
| `POST` | `/Patients/UpdateProfile` | Update name, birth date, blood group, and address |

Forgot-password recovery reuses `RequestLoginOtp` and `VerifyLoginOtp` to prove
mobile ownership, then calls `SetPassword` with the returned token.

Patient accounts are stored by the `AddPatients` migration. When Kavenegar is not
configured, sending SMS is skipped; the current OTP store also accepts `1111` for
local testing.

## Configuration

Copy `.env.example` to `.env` and update the SQL Server, JWT and S3 credentials
before deploying. A local `.env` is already present for development.

Connection strings, JWT settings, S3 settings, image optimization and the
Kavenegar SMS provider live in `Api/appsettings.json`.

## Notes

- The eventual-consistency middleware and the domain-event publishing queue from
  Crooch are intentionally **not** included.
- `AggregateRoot` still collects domain events so they can be dispatched
  synchronously in the future, but persistence does not publish them.
