using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Enums;

namespace ECommerce.API.Controllers.Admin;

[ApiController]
[Route("api/admin/supporttickets")]
[Authorize(Roles = "Admin")]
public class AdminSupportTicketsController(AppDbContext db) : ControllerBase
{
    // GET: /api/admin/supporttickets (All tickets for admin)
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

        if (!string.IsNullOrEmpty(category))
            query = query.Where(t => t.Category == category);

        if (!string.IsNullOrEmpty(search))
        {
            query = query.Where(t => 
                t.Subject.Contains(search) || 
                t.Description.Contains(search) ||
                t.User.FullName.Contains(search) ||
                t.User.Email.Contains(search));
        }

        var totalCount = await query.CountAsync();
        
        var tickets = await query
            .OrderByDescending(t => t.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(t => new AdminSupportTicketDTO
            {
                Id = t.Id,
                Subject = t.Subject,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                Category = t.Category,
                UserId = t.UserId,
                UserName = t.User.FullName,
                UserEmail = t.User.Email,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ReplyCount = t.SupportTicketReplies.Count,
                LastReplyAt = t.SupportTicketReplies.OrderByDescending(r => r.CreatedAt).FirstOrDefault().CreatedAt
            })
            .ToListAsync();

        return Ok(new { 
            data = tickets, 
            total = totalCount
        });
    }

    // GET: /api/admin/supporttickets/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetTicket(int id)
    {
        var ticket = await db.SupportTickets
            .Include(t => t.User)
            .Include(t => t.SupportTicketReplies)
                .ThenInclude(r => r.User)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (ticket == null)
            return NotFound();

        var ticketDTO = new AdminSupportTicketDetailDTO
        {
            Id = ticket.Id,
            Subject = ticket.Subject,
            Description = ticket.Description,
            Status = ticket.Status,
            Priority = ticket.Priority,
            Category = ticket.Category,
            UserId = ticket.UserId,
            UserName = ticket.User.FullName,
            UserEmail = ticket.User.Email,
            CreatedAt = ticket.CreatedAt,
            UpdatedAt = ticket.UpdatedAt,
            Replies = ticket.SupportTicketReplies.Select(r => new SupportTicketReplyDTO
            {
                Id = r.Id,
                Message = r.Message,
                IsAdminReply = r.IsAdminReply,
                UserId = r.UserId,
                UserName = r.User?.FullName ?? "Admin",
                CreatedAt = r.CreatedAt
            }).OrderBy(r => r.CreatedAt).ToList()
        };

        return Ok(ticketDTO);
    }

    // PUT: /api/admin/supporttickets/{id}/status
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateTicketStatus(int id, [FromBody] UpdateTicketStatusRequest request)
    {
        var ticket = await db.SupportTickets.FindAsync(id);
        if (ticket == null)
            return NotFound();

        ticket.Status = request.Status;
        ticket.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();

        return Ok(new { message = "Ticket durumu güncellendi" });
    }

    // PUT: /api/admin/supporttickets/{id}/priority
    [HttpPut("{id}/priority")]
    public async Task<IActionResult> UpdateTicketPriority(int id, [FromBody] UpdateTicketPriorityRequest request)
    {
        var ticket = await db.SupportTickets.FindAsync(id);
        if (ticket == null)
            return NotFound();

        ticket.Priority = request.Priority;
        ticket.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();

        return Ok(new { message = "Ticket önceliği güncellendi" });
    }

    // POST: /api/admin/supporttickets/{id}/reply
    [HttpPost("{id}/reply")]
    public async Task<IActionResult> AddAdminReply(int id, [FromBody] AddAdminReplyRequest request)
    {
        var ticket = await db.SupportTickets.FindAsync(id);
        if (ticket == null)
            return NotFound();

        var adminUserId = int.Parse(User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)!.Value);

        var reply = new SupportTicketReply
        {
            TicketId = id,
            Message = request.Message,
            IsAdminReply = true,
            UserId = adminUserId,
            CreatedAt = DateTime.UtcNow
        };

        db.SupportTicketReplies.Add(reply);

        // Update ticket status if specified
        if (request.NewStatus.HasValue)
        {
            ticket.Status = request.NewStatus.Value;
            ticket.UpdatedAt = DateTime.UtcNow;
        }

        await db.SaveChangesAsync();

        return Ok(new { message = "Admin yanıtı eklendi" });
    }

    // GET: /api/admin/supporttickets/statistics
    [HttpGet("statistics")]
    public async Task<IActionResult> GetTicketStatistics()
    {
        var totalTickets = await db.SupportTickets.CountAsync();
        var openTickets = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.Open);
        var inProgressTickets = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.InProgress);
        var resolvedTickets = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.Resolved);
        var closedTickets = await db.SupportTickets.CountAsync(t => t.Status == SupportTicketStatus.Closed);

        var highPriorityTickets = await db.SupportTickets.CountAsync(t => 
            t.Priority == SupportTicketPriority.High && 
            t.Status != SupportTicketStatus.Resolved && 
            t.Status != SupportTicketStatus.Closed);

        return Ok(new SupportTicketStatisticsDTO
        {
            TotalTickets = totalTickets,
            OpenTickets = openTickets,
            InProgressTickets = inProgressTickets,
            ResolvedTickets = resolvedTickets,
            ClosedTickets = closedTickets,
            HighPriorityTickets = highPriorityTickets,
            AverageResponseTimeHours = 24.0 // Default value for now
        });
    }

    // GET: /api/admin/supporttickets/categories
    [HttpGet("categories")]
    public async Task<IActionResult> GetTicketCategories()
    {
        var categories = await db.SupportTickets
            .Where(t => !string.IsNullOrEmpty(t.Category))
            .GroupBy(t => t.Category)
            .Select(g => new { 
                Category = g.Key, 
                Count = g.Count() 
            })
            .OrderByDescending(c => c.Count)
            .ToListAsync();

        return Ok(categories);
    }

    // DELETE: /api/admin/supporttickets/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTicket(int id)
    {
        var ticket = await db.SupportTickets
            .Include(t => t.SupportTicketReplies)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (ticket == null)
            return NotFound();

        db.SupportTicketReplies.RemoveRange(ticket.SupportTicketReplies);
        db.SupportTickets.Remove(ticket);
        await db.SaveChangesAsync();

        return NoContent();
    }

    // POST: /api/admin/supporttickets/bulk-update
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdateTickets([FromBody] BulkUpdateTicketsRequest request)
    {
        var tickets = await db.SupportTickets
            .Where(t => request.TicketIds.Contains(t.Id))
            .ToListAsync();

        if (!tickets.Any())
            return BadRequest("Hiçbir ticket bulunamadı");

        foreach (var ticket in tickets)
        {
            if (request.Status.HasValue)
                ticket.Status = request.Status.Value;
            
            if (request.Priority.HasValue)
                ticket.Priority = request.Priority.Value;

            ticket.UpdatedAt = DateTime.UtcNow;
        }

        await db.SaveChangesAsync();

        return Ok(new { message = $"{tickets.Count} ticket güncellendi" });
    }
}
