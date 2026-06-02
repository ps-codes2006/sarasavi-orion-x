using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    // =====================
    // USERS
    // =====================
    public DbSet<User> Users { get; set; }

    // =====================
    // BOOKS
    // =====================
    public DbSet<Book> Books { get; set; }

    // =====================
    // STUDENTS
    // =====================
    public DbSet<Student> Students { get; set; }

    // =====================
    // BORROWS
    // =====================
    public DbSet<Borrow> Borrows { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // =====================
        // USER CONFIG
        // =====================
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<User>()
            .Property(u => u.Name)
            .IsRequired();

        modelBuilder.Entity<User>()
            .Property(u => u.Email)
            .IsRequired();

        modelBuilder.Entity<User>()
            .Property(u => u.PasswordHash)
            .IsRequired();

        modelBuilder.Entity<User>()
            .Property(u => u.Role)
            .IsRequired();

        // =====================
        // BOOK CONFIG
        // =====================
        modelBuilder.Entity<Book>()
            .Property(b => b.Title)
            .IsRequired();

        modelBuilder.Entity<Book>()
            .Property(b => b.Author)
            .IsRequired();

        modelBuilder.Entity<Book>()
            .Property(b => b.ISBN)
            .IsRequired();

        modelBuilder.Entity<Book>()
            .Property(b => b.TotalCopies)
            .IsRequired();

        modelBuilder.Entity<Book>()
            .Property(b => b.AvailableCopies)
            .IsRequired();

        // =====================
        // STUDENT CONFIG
        // =====================
        modelBuilder.Entity<Student>()
            .Property(s => s.Name)
            .IsRequired();

        modelBuilder.Entity<Student>()
            .Property(s => s.Email)
            .IsRequired();

        modelBuilder.Entity<Student>()
            .HasIndex(s => s.Email)
            .IsUnique();

        // =====================
        // BORROW CONFIG
        // =====================
        modelBuilder.Entity<Borrow>()
            .Property(b => b.StudentId)
            .IsRequired();

        modelBuilder.Entity<Borrow>()
            .Property(b => b.BookId)
            .IsRequired();
    }
}