using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;
using ECommerce.Domain.Enums;
using ECommerce.Infrastructure.Data;
using System.Security.Claims;
using System.Text.Json;

namespace ECommerce.API.Controllers.Admin;

[ApiController]
[Route("api/admin/user-activities")]
[Authorize(Roles = "Admin")]
public class AdminUserActivitiesController(AppDbContext db) : ControllerBase
{
    // GET: /api/admin/user-activities
    [HttpGet]
    public async Task<IActionResult> GetUserActivities(
        [FromQuery] int page = 1, 
        [FromQuery] int pageSize = 20,
        [FromQuery] int? userId = null,
        [FromQuery] UserActivityType? activityType = null,
        [FromQuery] DateTime? startDate = null,
        [FromQuery] DateTime? endDate = null,
        [FromQuery] string? search = null)
    {
        var query = db.UserActivities
            .Include(ua => ua.User)
            .AsQueryable();

        // Apply filters
        if (userId.HasValue)
            query = query.Where(ua => ua.UserId == userId.Value);

        if (activityType.HasValue)
            query = query.Where(ua => ua.ActivityType == activityType.Value);

        if (startDate.HasValue)
            query = query.Where(ua => ua.CreatedAt >= startDate.Value);

        if (endDate.HasValue)
            query = query.Where(ua => ua.CreatedAt <= endDate.Value);

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(ua => ua.Description.Contains(search) || ua.User.FullName.Contains(search));

        var totalCount = await query.CountAsync();
        
        var activities = await query
            .OrderByDescending(ua => ua.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(ua => new UserActivityDTO
            {
                Id = ua.Id,
                UserId = ua.UserId,
                UserName = ua.User.FullName,
                ActivityType = ua.ActivityType,
                Description = ua.Description,
                IPAddress = ua.IPAddress,
                UserAgent = ua.UserAgent,
                CreatedAt = ua.CreatedAt,
                Metadata = ua.Metadata // Return as string, will be parsed on frontend if needed
            })
            .ToListAsync();

        return Ok(new { 
            activities, 
            totalCount, 
            currentPage = page, 
            totalPages = (int)Math.Ceiling((double)totalCount / pageSize)
        });
    }

    // GET: /api/admin/user-activities/statistics
    [HttpGet("statistics")]
    public async Task<IActionResult> GetActivityStatistics([FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null)
    {
        var query = db.UserActivities.AsQueryable();

        if (startDate.HasValue)
            query = query.Where(ua => ua.CreatedAt >= startDate.Value);

        if (endDate.HasValue)
            query = query.Where(ua => ua.CreatedAt <= endDate.Value);

        var stats = new
        {
            TotalActivities = await query.CountAsync(),
            ActivityTypes = await query
                .GroupBy(ua => ua.ActivityType)
                .Select(g => new { Type = g.Key.ToString(), Count = g.Count() })
                .ToListAsync(),
            TopActiveUsers = await query
                .GroupBy(ua => new { ua.UserId, ua.User.FullName })
                .Select(g => new { UserId = g.Key.UserId, UserName = g.Key.FullName, ActivityCount = g.Count() })
                .OrderByDescending(x => x.ActivityCount)
                .Take(10)
                .ToListAsync(),
            HourlyDistribution = await GetHourlyDistribution(query),
            DailyActivity = await GetDailyActivity(query, startDate ?? DateTime.UtcNow.AddDays(-7), endDate ?? DateTime.UtcNow)
        };

        return Ok(stats);
    }

    // GET: /api/admin/user-activities/user/{userId}
    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetUserActivityHistory(int userId, [FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        var user = await db.Users.FindAsync(userId);
        if (user == null)
            return NotFound("Kullanıcı bulunamadı.");

        var query = db.UserActivities.Where(ua => ua.UserId == userId);
        var totalCount = await query.CountAsync();
        
        var activities = await query
            .OrderByDescending(ua => ua.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(ua => new UserActivityDTO
            {
                Id = ua.Id,
                UserId = ua.UserId,
                UserName = user.FullName,
                ActivityType = ua.ActivityType,
                Description = ua.Description,
                IPAddress = ua.IPAddress,
                UserAgent = ua.UserAgent,
                CreatedAt = ua.CreatedAt,
                Metadata = ua.Metadata // Return as string, will be parsed on frontend if needed
            })
            .ToListAsync();

        return Ok(new { 
            activities, 
            totalCount, 
            currentPage = page, 
            totalPages = (int)Math.Ceiling((double)totalCount / pageSize),
            userName = user.FullName
        });
    }

    // POST: /api/admin/user-activities/track
    [HttpPost("track")]
    public async Task<IActionResult> TrackActivity([FromBody] CreateUserActivityDTO dto)
    {
        var user = await db.Users.FindAsync(dto.UserId);
        if (user == null)
            return BadRequest("Geçersiz kullanıcı ID.");

        var activity = new UserActivity
        {
            UserId = dto.UserId,
            ActivityType = dto.ActivityType,
            Description = dto.Description,
            IPAddress = dto.IPAddress,
            UserAgent = dto.UserAgent,
            Metadata = dto.Metadata != null ? JsonSerializer.Serialize(dto.Metadata) : null,
            CreatedAt = DateTime.UtcNow
        };

        db.UserActivities.Add(activity);
        await db.SaveChangesAsync();

        return Ok("Aktivite başarıyla kaydedildi.");
    }

    // DELETE: /api/admin/user-activities/cleanup
    [HttpDelete("cleanup")]
    public async Task<IActionResult> CleanupOldActivities([FromQuery] int daysOld = 90)
    {
        var cutoffDate = DateTime.UtcNow.AddDays(-daysOld);
        var oldActivities = await db.UserActivities
            .Where(ua => ua.CreatedAt < cutoffDate)
            .ToListAsync();

        db.UserActivities.RemoveRange(oldActivities);
        await db.SaveChangesAsync();

        return Ok($"{oldActivities.Count} eski aktivite kaydı temizlendi.");
    }

    private async Task<List<object>> GetHourlyDistribution(IQueryable<UserActivity> query)
    {
        return await query
            .GroupBy(ua => ua.CreatedAt.Hour)
            .Select(g => new { Hour = g.Key, Count = g.Count() })
            .OrderBy(x => x.Hour)
            .Cast<object>()
            .ToListAsync();
    }

    private async Task<List<object>> GetDailyActivity(IQueryable<UserActivity> query, DateTime startDate, DateTime endDate)
    {
        return await query
            .Where(ua => ua.CreatedAt >= startDate && ua.CreatedAt <= endDate)
            .GroupBy(ua => ua.CreatedAt.Date)
            .Select(g => new { Date = g.Key, Count = g.Count() })
            .OrderBy(x => x.Date)
            .Cast<object>()
            .ToListAsync();
    }
}

// Helper service for tracking activities
public class ActivityTrackingService(AppDbContext db)
{
    public async Task TrackActivityAsync(int userId, UserActivityType activityType, string description, 
        string? ipAddress = null, string? userAgent = null, Dictionary<string, object>? metadata = null)
    {
        var activity = new UserActivity
        {
            UserId = userId,
            ActivityType = activityType,
            Description = description,
            IPAddress = ipAddress,
            UserAgent = userAgent,
            Metadata = metadata != null ? JsonSerializer.Serialize(metadata) : null,
            CreatedAt = DateTime.UtcNow
        };

        db.UserActivities.Add(activity);
        await db.SaveChangesAsync();
    }
}
