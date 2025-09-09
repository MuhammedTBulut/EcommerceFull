using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;
using ECommerce.Domain.Enums;
using ECommerce.Infrastructure.Data;
using System.Security.Claims;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/support-tickets")]
public class SupportTicketsController(AppDbContext db) : ControllerBase
{
    // GET: /api/support-tickets (Customer - own tickets only)
    [HttpGet]
    [Authorize]
    public async Task<IActionResult> GetMyTickets([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        var query = db.SupportTickets
            .Include(t => t.SupportTicketReplies)
            .Where(t => t.UserId == userId);

        var totalCount = await query.CountAsync();
        
        var tickets = await query
            .OrderByDescending(t => t.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(t => new SupportTicketDTO
            {
                Id = t.Id,
                Subject = t.Subject,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                Category = t.Category,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ReplyCount = t.SupportTicketReplies.Count
            })
            .ToListAsync();

        return Ok(new { 
            tickets, 
            totalCount, 
            currentPage = page, 
            totalPages = (int)Math.Ceiling((double)totalCount / pageSize)
        });
    }

    // GET: /api/support-tickets/{id} (Customer - own ticket only)
    [HttpGet("{id}")]
    [Authorize]
    public async Task<IActionResult> GetMyTicket(int id)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        var ticket = await db.SupportTickets
            .Include(t => t.SupportTicketReplies)
            .ThenInclude(r => r.User)
            .Include(t => t.User)
            .Where(t => t.Id == id && t.UserId == userId)
            .Select(t => new SupportTicketDetailDTO
            {
                Id = t.Id,
                Subject = t.Subject,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                Category = t.Category,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                CustomerName = t.User.FullName,
                Replies = t.SupportTicketReplies.OrderBy(r => r.CreatedAt).Select(r => new SupportTicketReplyDTO
                {
                    Id = r.Id,
                    Message = r.Message,
                    IsAdminReply = r.IsAdminReply,
                    CreatedAt = r.CreatedAt,
                    AuthorName = r.User.FullName
                }).ToList()
            })
            .FirstOrDefaultAsync();

        if (ticket == null)
            return NotFound("Destek talebi bulunamadı.");

        return Ok(ticket);
    }

    // POST: /api/support-tickets (Customer - create new ticket)
    [HttpPost]
    [Authorize]
    public async Task<IActionResult> CreateTicket([FromBody] CreateSupportTicketDTO dto)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        var ticket = new SupportTicket
        {
            UserId = userId,
            Subject = dto.Subject,
            Description = dto.Description,
            Priority = dto.Priority,
            Category = dto.Category,
            Status = SupportTicketStatus.Open,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.SupportTickets.Add(ticket);
        await db.SaveChangesAsync();

        return Ok(new { message = "Destek talebi başarıyla oluşturuldu.", ticketId = ticket.Id });
    }

    // POST: /api/support-tickets/{id}/reply (Customer - reply to own ticket)
    [HttpPost("{id}/reply")]
    [Authorize]
    public async Task<IActionResult> ReplyToTicket(int id, [FromBody] CreateSupportTicketReplyDTO dto)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        var ticket = await db.SupportTickets
            .Where(t => t.Id == id && t.UserId == userId)
            .FirstOrDefaultAsync();

        if (ticket == null)
            return NotFound("Destek talebi bulunamadı.");

        if (ticket.Status == SupportTicketStatus.Closed)
            return BadRequest("Kapalı destek taleplerına yanıt verilemez.");

        var reply = new SupportTicketReply
        {
            SupportTicketId = id,
            UserId = userId,
            Message = dto.Message,
            IsAdminReply = false,
            CreatedAt = DateTime.UtcNow
        };

        // Update ticket status to waiting for admin
        ticket.Status = SupportTicketStatus.WaitingForAdmin;
        ticket.UpdatedAt = DateTime.UtcNow;

        db.SupportTicketReplies.Add(reply);
        await db.SaveChangesAsync();

        return Ok("Yanıt başarıyla gönderildi.");
    }
}

// Admin Support Tickets Controller
[ApiController]
[Route("api/admin/support-tickets")]
[Authorize(Roles = "Admin")]
public class AdminSupportTicketsController(AppDbContext db) : ControllerBase
{
    // GET: /api/admin/support-tickets (Admin - all tickets)
    [HttpGet]
    public async Task<IActionResult> GetAllTickets(
        [FromQuery] int page = 1, 
        [FromQuery] int pageSize = 10,
        [FromQuery] SupportTicketStatus? status = null,
        [FromQuery] SupportTicketPriority? priority = null,
        [FromQuery] string? category = null,
        [FromQuery] string? search = null)
    {
        var query = db.SupportTickets
            .Include(t => t.User)
            .Include(t => t.SupportTicketReplies)
            .AsQueryable();

        // Apply filters
        if (status.HasValue)
            query = query.Where(t => t.Status == status.Value);

        if (priority.HasValue)
            query = query.Where(t => t.Priority == priority.Value);

        if (!string.IsNullOrWhiteSpace(category))
            query = query.Where(t => t.Category == category);

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(t => t.Subject.Contains(search) || t.User.FullName.Contains(search));

        var totalCount = await query.CountAsync();
        
        var tickets = await query
            .OrderByDescending(t => t.UpdatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(t => new AdminSupportTicketDTO
            {
                Id = t.Id,
                Subject = t.Subject,
                Status = t.Status,
                Priority = t.Priority,
                Category = t.Category,
                CustomerName = t.User.FullName,
                CustomerEmail = t.User.Email,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ReplyCount = t.SupportTicketReplies.Count,
                LastReplyAt = t.SupportTicketReplies.OrderByDescending(r => r.CreatedAt).Select(r => r.CreatedAt).FirstOrDefault()
            })
            .ToListAsync();

        return Ok(new { 
            tickets, 
            totalCount, 
            currentPage = page, 
            totalPages = (int)Math.Ceiling((double)totalCount / pageSize)
        });
    }

    // GET: /api/admin/support-tickets/{id} (Admin - any ticket)
    [HttpGet("{id}")]
    public async Task<IActionResult> GetTicket(int id)
    {
        var ticket = await db.SupportTickets
            .Include(t => t.SupportTicketReplies)
            .ThenInclude(r => r.User)
            .Include(t => t.User)
            .Where(t => t.Id == id)
            .Select(t => new SupportTicketDetailDTO
            {
                Id = t.Id,
                Subject = t.Subject,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                Category = t.Category,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                CustomerName = t.User.FullName,
                CustomerEmail = t.User.Email,
                Replies = t.SupportTicketReplies.OrderBy(r => r.CreatedAt).Select(r => new SupportTicketReplyDTO
                {
                    Id = r.Id,
                    Message = r.Message,
                    IsAdminReply = r.IsAdminReply,
                    CreatedAt = r.CreatedAt,
                    AuthorName = r.User.FullName
                }).ToList()
            })
            .FirstOrDefaultAsync();

        if (ticket == null)
            return NotFound("Destek talebi bulunamadı.");

        return Ok(ticket);
    }

    // POST: /api/admin/support-tickets/{id}/reply (Admin reply)
    [HttpPost("{id}/reply")]
    public async Task<IActionResult> AdminReplyToTicket(int id, [FromBody] AdminSupportTicketReplyDTO dto)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        var ticket = await db.SupportTickets.FindAsync(id);
        if (ticket == null)
            return NotFound("Destek talebi bulunamadı.");

        var reply = new SupportTicketReply
        {
            SupportTicketId = id,
            UserId = userId,
            Message = dto.Message,
            IsAdminReply = true,
            CreatedAt = DateTime.UtcNow
        };

        // Update ticket status based on admin action
        ticket.Status = dto.CloseTicket ? SupportTicketStatus.Closed : SupportTicketStatus.WaitingForCustomer;
        ticket.UpdatedAt = DateTime.UtcNow;

        db.SupportTicketReplies.Add(reply);
        await db.SaveChangesAsync();

        return Ok("Admin yanıtı başarıyla gönderildi.");
    }

    // PUT: /api/admin/support-tickets/{id}/status
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateTicketStatus(int id, [FromBody] UpdateTicketStatusDTO dto)
    {
        var ticket = await db.SupportTickets.FindAsync(id);
        if (ticket == null)
            return NotFound("Destek talebi bulunamadı.");

        ticket.Status = dto.Status;
        ticket.Priority = dto.Priority;
        ticket.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();

        return Ok("Destek talebi durumu güncellendi.");
    }

    // GET: /api/admin/support-tickets/statistics
    [HttpGet("statistics")]
    public async Task<IActionResult> GetTicketStatistics()
    {
        var stats = new
        {
            TotalTickets = await db.SupportTickets.CountAsync(),
            OpenTickets = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.Open),
            WaitingForAdmin = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.WaitingForAdmin),
            WaitingForCustomer = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.WaitingForCustomer),
            ClosedTickets = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.Closed),
            HighPriorityTickets = await db.SupportTickets.CountAsync(t => t.Priority == SupportTicketPriority.High && t.Status != SupportTicketStatus.Closed),
            AvgResponseTime = await GetAverageResponseTime()
        };

        return Ok(stats);
    }

    private async Task<double> GetAverageResponseTime()
    {
        // Calculate average response time in hours
        var tickets = await db.SupportTickets
            .Include(t => t.SupportTicketReplies)
            .Where(t => t.SupportTicketReplies.Any(r => r.IsAdminReply))
            .ToListAsync();

        if (!tickets.Any()) return 0;

        var responseTimes = tickets.Select(t =>
        {
            var firstAdminReply = t.SupportTicketReplies
                .Where(r => r.IsAdminReply)
                .OrderBy(r => r.CreatedAt)
                .FirstOrDefault();

            return firstAdminReply != null 
                ? (firstAdminReply.CreatedAt - t.CreatedAt).TotalHours 
                : 0;
        }).Where(rt => rt > 0);

        return responseTimes.Any() ? responseTimes.Average() : 0;
    }
}
