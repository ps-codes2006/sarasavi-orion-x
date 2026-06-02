using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BorrowController : ControllerBase
{
    private readonly AppDbContext _context;

    public BorrowController(AppDbContext context)
    {
        _context = context;
    }

    // =====================
    // ISSUE BOOK
    // =====================
    [HttpPost("issue")]
    public async Task<IActionResult> IssueBook(BorrowDto dto)
    {
        var student = await _context.Students.FindAsync(dto.StudentId);
        if (student == null)
            return NotFound(new { message = "Student not found" });

        var book = await _context.Books.FindAsync(dto.BookId);
        if (book == null)
            return NotFound(new { message = "Book not found" });

        if (book.AvailableCopies <= 0)
            return BadRequest(new { message = "No available copies" });

        var borrow = new Borrow
        {
            StudentId = dto.StudentId,
            BookId = dto.BookId,
            BorrowDate = DateTime.Now,
            IsReturned = false
        };

        book.AvailableCopies -= 1;

        _context.Borrows.Add(borrow);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Book issued successfully",
            borrow
        });
    }

    // =====================
    // RETURN BOOK
    // =====================
    [HttpPost("return/{id}")]
    public async Task<IActionResult> ReturnBook(int id)
    {
        var borrow = await _context.Borrows
            .Include(b => b.Book)
            .FirstOrDefaultAsync(b => b.Id == id);

        if (borrow == null)
            return NotFound(new { message = "Borrow record not found" });

        if (borrow.IsReturned)
            return BadRequest(new { message = "Book already returned" });

        borrow.IsReturned = true;
        borrow.ReturnDate = DateTime.Now;

        if (borrow.Book != null)
        {
            borrow.Book.AvailableCopies += 1;
        }

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Book returned successfully"
        });
    }

    // =====================
    // GET ALL BORROWS
    // =====================
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var data = await _context.Borrows
            .Include(b => b.Book)
            .Include(b => b.Student)
            .ToListAsync();

        return Ok(data);
    }

    // =====================
    // GET ACTIVE BORROWS
    // =====================
    [HttpGet("active")]
    public async Task<IActionResult> GetActive()
    {
        var data = await _context.Borrows
            .Include(b => b.Book)
            .Include(b => b.Student)
            .Where(b => b.IsReturned == false)
            .ToListAsync();

        return Ok(data);
    }

    // =====================
    // GET BY ID
    // =====================
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var borrow = await _context.Borrows
            .Include(b => b.Book)
            .Include(b => b.Student)
            .FirstOrDefaultAsync(b => b.Id == id);

        if (borrow == null)
            return NotFound(new { message = "Borrow not found" });

        return Ok(borrow);
    }
}