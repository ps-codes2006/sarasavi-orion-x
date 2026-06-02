using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly AppDbContext _context;

    public BooksController(AppDbContext context)
    {
        _context = context;
    }

    // GET ALL BOOKS
    [HttpGet]
    public async Task<IActionResult> GetBooks()
    {
        var books = await _context.Books.ToListAsync();
        return Ok(books);
    }

    // ADD BOOK
    [HttpPost]
    public async Task<IActionResult> AddBook(BookDto dto)
    {
        var book = new Book
        {
            Title = dto.Title,
            Author = dto.Author,
            Category = dto.Category,
            ISBN = dto.ISBN,
            TotalCopies = dto.TotalCopies,
            AvailableCopies = dto.TotalCopies
        };

        _context.Books.Add(book);
        await _context.SaveChangesAsync();

        return Ok(book);
    }

    // DELETE BOOK
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBook(int id)
    {
        var book = await _context.Books.FindAsync(id);

        if (book == null)
            return NotFound();

        _context.Books.Remove(book);
        await _context.SaveChangesAsync();

        return Ok("Book deleted");
    }

    // SEARCH BOOK
    [HttpGet("search")]
    public async Task<IActionResult> Search(string key)
    {
        var books = await _context.Books
            .Where(b =>
                b.Title.Contains(key) ||
                b.Author.Contains(key) ||
                b.Category.Contains(key))
            .ToListAsync();

        return Ok(books);
    }
}