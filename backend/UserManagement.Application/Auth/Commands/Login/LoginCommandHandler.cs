using MediatR;
using UserManagement.Application.Common.Interfaces;
using UserManagement.Domain.Interfaces;
using System.Security.Cryptography;
using System.Text;

namespace UserManagement.Application.Auth.Commands.Login;

public class LoginCommandHandler : IRequestHandler<LoginCommand, LoginResponse>
{
    private readonly IUserRepository _userRepository;
    private readonly IJwtTokenService _jwtTokenService;

    public LoginCommandHandler(IUserRepository userRepository, IJwtTokenService jwtTokenService)
    {
        _userRepository = userRepository;
        _jwtTokenService = jwtTokenService;
    }

    public async Task<LoginResponse> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByEmailAsync(request.Email);
        if (user == null)
        {
            throw new UnauthorizedAccessException("Credenciais inválidas");
        }

        var hashedPassword = HashPassword(request.Password);
        if (user.Password != hashedPassword)
        {
            throw new UnauthorizedAccessException("Credenciais inválidas");
        }

        var token = _jwtTokenService.GenerateToken(user);
        var expiresAt = _jwtTokenService.GetTokenExpiration();

        return new LoginResponse
        {
            Token = token,
            UserId = user.Id,
            UserName = user.Name,
            Email = user.Email,
            ExpiresAt = expiresAt
        };
    }

    private static string HashPassword(string password)
    {
        using var sha256 = SHA256.Create();
        var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToBase64String(hashedBytes);
    }
}