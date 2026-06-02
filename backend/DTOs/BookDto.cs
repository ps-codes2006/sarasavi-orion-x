using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class BookDto
{
    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Author { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    [Required]
    public string ISBN { get; set; } = string.Empty;

    [Range(1, int.MaxValue, ErrorMessage = "Total copies must be greater than 0")]
    public int TotalCopies { get; set; }

    public int AvailableCopies { get; set; }
}