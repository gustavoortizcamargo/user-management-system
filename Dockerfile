FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build-env
WORKDIR /app

COPY *.sln ./

COPY backend/UserManagement.Domain/*.csproj ./backend/UserManagement.Domain/
COPY backend/UserManagement.Application/*.csproj ./backend/UserManagement.Application/
COPY backend/UserManagement.Infrastructure/*.csproj ./backend/UserManagement.Infrastructure/
COPY backend/UserManagement.API/*.csproj ./backend/UserManagement.API/
COPY backend/UserManagement.Tests/*.csproj ./backend/UserManagement.Tests/

RUN dotnet restore

COPY backend/ ./backend/

RUN dotnet publish backend/UserManagement.API/UserManagement.API.csproj -c Release -o out

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build-env /app/out .

EXPOSE 80
EXPOSE 443

ENTRYPOINT ["dotnet", "UserManagement.API.dll"]