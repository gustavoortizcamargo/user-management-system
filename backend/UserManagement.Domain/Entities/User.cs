using System.ComponentModel.DataAnnotations;

namespace UserManagement.Domain.Entities;

public class User
{
    public int Id { get; set; }
    
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    [MaxLength(255)]
    public string Email { get; set; } = string.Empty;
    
    [Required]
    [MinLength(6)]
    public string Password { get; set; } = string.Empty;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public DateTime? UpdatedAt { get; set; }

    public bool IsEmailValid()
    {
        return !string.IsNullOrWhiteSpace(Email) && 
               Email.Contains('@') && 
               Email.Length <= 255;
    }
}