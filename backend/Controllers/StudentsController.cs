using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public StudentsController(AppDbContext context)
    {
        _context = context;
    }

    // =====================
    // GET ALL STUDENTS
    // =====================
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var students = await _context.Students.ToListAsync();
        return Ok(students);
    }

    // =====================
    // GET BY ID
    // =====================
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var student = await _context.Students.FindAsync(id);

        if (student == null)
        {
            return NotFound(new { message = "Student not found" });
        }

        return Ok(student);
    }

    // =====================
    // CREATE STUDENT
    // =====================
    [HttpPost]
    public async Task<IActionResult> Create(StudentDto dto)
    {
        var student = new Student
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone ?? string.Empty,
            Department = dto.Department ?? string.Empty
        };

        _context.Students.Add(student);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Student created successfully",
            student
        });
    }

    // =====================
    // UPDATE STUDENT
    // =====================
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, StudentDto dto)
    {
        var student = await _context.Students.FindAsync(id);

        if (student == null)
        {
            return NotFound(new { message = "Student not found" });
        }

        student.Name = dto.Name;
        student.Email = dto.Email;
        student.Phone = dto.Phone ?? string.Empty;
        student.Department = dto.Department ?? string.Empty;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Student updated successfully",
            student
        });
    }

    // =====================
    // DELETE STUDENT
    // =====================
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var student = await _context.Students.FindAsync(id);

        if (student == null)
        {
            return NotFound(new { message = "Student not found" });
        }

        _context.Students.Remove(student);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Student deleted successfully"
        });
    }

    // =====================
    // SEARCH STUDENTS (FIXED)
    // =====================
    [HttpGet("search")]
    public async Task<IActionResult> Search(string key)
    {
        if (string.IsNullOrWhiteSpace(key))
        {
            return BadRequest(new { message = "Search key is required" });
        }

        key = key.ToLower();

        var result = await _context.Students
            .Where(s =>
                s.Name.ToLower().Contains(key) ||
                s.Email.ToLower().Contains(key) ||
                (s.Department != null &&
                 s.Department.ToLower().Contains(key))
            )
            .ToListAsync();

        return Ok(result);
    }
}