using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class BorrowDto
{
    [Required]
    public int StudentId { get; set; }

    [Required]
    public int BookId { get; set; }
}