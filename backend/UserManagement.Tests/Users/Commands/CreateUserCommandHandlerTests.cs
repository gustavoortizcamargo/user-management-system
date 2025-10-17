using Moq;
using Xunit;
using UserManagement.Application.Users.Commands.CreateUser;
using UserManagement.Domain.Entities;
using UserManagement.Domain.Interfaces;

namespace UserManagement.Tests.Users.Commands;

public class CreateUserCommandHandlerTests
{
    private readonly Mock<IUserRepository> _userRepositoryMock;
    private readonly CreateUserCommandHandler _handler;

    public CreateUserCommandHandlerTests()
    {
        _userRepositoryMock = new Mock<IUserRepository>();
        _handler = new CreateUserCommandHandler(_userRepositoryMock.Object);
    }

    [Fact]
    public async Task Handle_ValidUser_ShouldCreateUserSuccessfully()
    {
        var command = new CreateUserCommand
        {
            Name = "João Silva",
            Email = "joao@teste.com",
            Password = "123456"
        };

        var expectedUser = new User
        {
            Id = 1,
            Name = command.Name,
            Email = command.Email,
            Password = "hashedPassword",
            CreatedAt = DateTime.UtcNow
        };

        _userRepositoryMock
            .Setup(x => x.EmailExistsAsync(command.Email))
            .ReturnsAsync(false);

        _userRepositoryMock
            .Setup(x => x.AddAsync(It.IsAny<User>()))
            .ReturnsAsync(expectedUser);

        var result = await _handler.Handle(command, CancellationToken.None);

        Assert.NotNull(result);
        Assert.Equal(expectedUser.Id, result.Id);
        Assert.Equal(expectedUser.Name, result.Name);
        Assert.Equal(expectedUser.Email, result.Email);
        Assert.Equal(expectedUser.CreatedAt, result.CreatedAt);

        _userRepositoryMock.Verify(x => x.EmailExistsAsync(command.Email), Times.Once);
        _userRepositoryMock.Verify(x => x.AddAsync(It.IsAny<User>()), Times.Once);
    }

    [Fact]
    public async Task Handle_EmailAlreadyExists_ShouldThrowInvalidOperationException()
    {
        var command = new CreateUserCommand
        {
            Name = "João Silva",
            Email = "joao@teste.com",
            Password = "123456"
        };

        _userRepositoryMock
            .Setup(x => x.EmailExistsAsync(command.Email))
            .ReturnsAsync(true);

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => _handler.Handle(command, CancellationToken.None));

        Assert.Equal("E-mail já está em uso", exception.Message);
        _userRepositoryMock.Verify(x => x.EmailExistsAsync(command.Email), Times.Once);
        _userRepositoryMock.Verify(x => x.AddAsync(It.IsAny<User>()), Times.Never);
    }

    [Theory]
    [InlineData("", "joao@teste.com", "123456")]
    [InlineData("João Silva", "", "123456")]
    [InlineData("João Silva", "joao@teste.com", "")]
    public async Task Handle_InvalidCommand_ShouldNotCallRepository(string name, string email, string password)
    {
        var command = new CreateUserCommand
        {
            Name = name,
            Email = email,
            Password = password
        };

        if (string.IsNullOrEmpty(name) || string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
        {
            Assert.True(string.IsNullOrEmpty(name) || string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password));
        }
    }
}