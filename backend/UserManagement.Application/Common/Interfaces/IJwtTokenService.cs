using UserManagement.Domain.Entities;

namespace UserManagement.Application.Common.Interfaces;

public interface IJwtTokenService
{
    string GenerateToken(User user);
    DateTime GetTokenExpiration();
}