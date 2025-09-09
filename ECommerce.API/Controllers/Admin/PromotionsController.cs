using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;
using ECommerce.Domain.Enums;
using ECommerce.Infrastructure.Data;

namespace ECommerce.API.Controllers.Admin;

[ApiController]
[Route("api/admin/promotions")]
[Authorize(Roles = "Admin")]
public class AdminPromotionsController(AppDbContext db) : ControllerBase
{
    // GET: /api/admin/promotions
    [HttpGet]
    public async Task<IActionResult> GetPromotions(
        [FromQuery] int page = 1, 
        [FromQuery] int pageSize = 10,
        [FromQuery] PromotionStatus? status = null,
        [FromQuery] PromotionType? type = null,
        [FromQuery] string? search = null)
    {
        var query = db.Promotions.AsQueryable();

        // Apply filters
        if (status.HasValue)
            query = query.Where(p => p.Status == status.Value);

        if (type.HasValue)
            query = query.Where(p => p.Type == type.Value);

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(p => p.Name.Contains(search) || p.Code.Contains(search));

        var totalCount = await query.CountAsync();
        
        var promotions = await query
            .OrderByDescending(p => p.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(p => new PromotionDTO
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                Code = p.Code,
                Type = p.Type,
                Value = p.Value,
                MinimumOrderAmount = p.MinimumOrderAmount,
                MaxUsageCount = p.MaxUsageCount,
                UsedCount = p.UsedCount,
                StartDate = p.StartDate,
                EndDate = p.EndDate,
                Status = p.Status,
                IsActive = p.IsActive,
                CreatedAt = p.CreatedAt
            })
            .ToListAsync();

        return Ok(new { 
            promotions, 
            totalCount, 
            currentPage = page, 
            totalPages = (int)Math.Ceiling((double)totalCount / pageSize)
        });
    }

    // GET: /api/admin/promotions/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetPromotion(int id)
    {
        var promotion = await db.Promotions
            .Where(p => p.Id == id)
            .Select(p => new PromotionDTO
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                Code = p.Code,
                Type = p.Type,
                Value = p.Value,
                MinimumOrderAmount = p.MinimumOrderAmount,
                MaxUsageCount = p.MaxUsageCount,
                UsedCount = p.UsedCount,
                StartDate = p.StartDate,
                EndDate = p.EndDate,
                Status = p.Status,
                IsActive = p.IsActive,
                CreatedAt = p.CreatedAt
            })
            .FirstOrDefaultAsync();

        if (promotion == null)
            return NotFound("Promosyon bulunamadı.");

        return Ok(promotion);
    }

    // POST: /api/admin/promotions
    [HttpPost]
    public async Task<IActionResult> CreatePromotion([FromBody] CreatePromotionDTO dto)
    {
        if (await db.Promotions.AnyAsync(p => p.Code == dto.Code))
            return BadRequest("Bu promosyon kodu zaten kullanılıyor.");

        var promotion = new Promotion
        {
            Name = dto.Name,
            Description = dto.Description,
            Code = dto.Code.ToUpperInvariant(),
            Type = dto.Type,
            Value = dto.Value,
            MinimumOrderAmount = dto.MinimumOrderAmount,
            MaxUsageCount = dto.MaxUsageCount,
            StartDate = dto.StartDate ?? DateTime.UtcNow,
            EndDate = dto.EndDate ?? DateTime.UtcNow.AddDays(30),
            Status = PromotionStatus.Draft,
            IsActive = dto.IsActive,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        // Auto-activate if start date is in past or today
        if (dto.StartDate <= DateTime.UtcNow && dto.IsActive)
        {
            promotion.Status = PromotionStatus.Active;
        }

        db.Promotions.Add(promotion);
        await db.SaveChangesAsync();

        return Ok(new { message = "Promosyon başarıyla oluşturuldu.", promotionId = promotion.Id });
    }

    // PUT: /api/admin/promotions/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePromotion(int id, [FromBody] UpdatePromotionDTO dto)
    {
        var promotion = await db.Promotions.FindAsync(id);
        if (promotion == null)
            return NotFound("Promosyon bulunamadı.");

        promotion.Name = dto.Name;
        promotion.Description = dto.Description;
        promotion.Type = dto.Type;
        promotion.Value = dto.Value;
        promotion.MinimumOrderAmount = dto.MinimumOrderAmount;
        promotion.MaxUsageCount = dto.MaxUsageCount;
        promotion.StartDate = dto.StartDate ?? promotion.StartDate;
        promotion.EndDate = dto.EndDate ?? promotion.EndDate;
        promotion.IsActive = dto.IsActive;
        promotion.UpdatedAt = DateTime.UtcNow;

        // Update status based on dates and active flag
        if (!dto.IsActive)
        {
            promotion.Status = PromotionStatus.Disabled;
        }
        else if (dto.EndDate < DateTime.UtcNow)
        {
            promotion.Status = PromotionStatus.Expired;
        }
        else if (dto.StartDate <= DateTime.UtcNow)
        {
            promotion.Status = PromotionStatus.Active;
        }
        else
        {
            promotion.Status = PromotionStatus.Draft;
        }

        await db.SaveChangesAsync();

        return Ok("Promosyon başarıyla güncellendi.");
    }

    // DELETE: /api/admin/promotions/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePromotion(int id)
    {
        var promotion = await db.Promotions.FindAsync(id);
        if (promotion == null)
            return NotFound("Promosyon bulunamadı.");

        // Check if promotion has been used
        if (promotion.UsedCount > 0)
            return BadRequest("Kullanılmış promosyonlar silinemez. Bunun yerine deaktive edin.");

        db.Promotions.Remove(promotion);
        await db.SaveChangesAsync();

        return Ok("Promosyon başarıyla silindi.");
    }

    // POST: /api/admin/promotions/{id}/activate
    [HttpPost("{id}/activate")]
    public async Task<IActionResult> ActivatePromotion(int id)
    {
        var promotion = await db.Promotions.FindAsync(id);
        if (promotion == null)
            return NotFound("Promosyon bulunamadı.");

        if (promotion.EndDate < DateTime.UtcNow)
            return BadRequest("Süresi dolmuş promosyonlar aktifleştirilemez.");

        promotion.Status = PromotionStatus.Active;
        promotion.IsActive = true;
        promotion.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();

        return Ok("Promosyon başarıyla aktifleştirildi.");
    }

    // POST: /api/admin/promotions/{id}/deactivate
    [HttpPost("{id}/deactivate")]
    public async Task<IActionResult> DeactivatePromotion(int id)
    {
        var promotion = await db.Promotions.FindAsync(id);
        if (promotion == null)
            return NotFound("Promosyon bulunamadı.");

        promotion.Status = PromotionStatus.Disabled;
        promotion.IsActive = false;
        promotion.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();

        return Ok("Promosyon başarıyla deaktifleştirildi.");
    }

    // GET: /api/admin/promotions/statistics
    [HttpGet("statistics")]
    public async Task<IActionResult> GetPromotionStatistics()
    {
        var stats = new
        {
            TotalPromotions = await db.Promotions.CountAsync(),
            ActivePromotions = await db.Promotions.CountAsync(p => p.Status == PromotionStatus.Active),
            ExpiredPromotions = await db.Promotions.CountAsync(p => p.Status == PromotionStatus.Expired),
            DraftPromotions = await db.Promotions.CountAsync(p => p.Status == PromotionStatus.Draft),
            DisabledPromotions = await db.Promotions.CountAsync(p => p.Status == PromotionStatus.Disabled),
            TotalUsage = await db.Promotions.SumAsync(p => p.UsedCount),
            MostUsedPromotion = await GetMostUsedPromotion(),
            ExpiringPromotions = await db.Promotions
                .Where(p => p.Status == PromotionStatus.Active && p.EndDate <= DateTime.UtcNow.AddDays(7))
                .CountAsync()
        };

        return Ok(stats);
    }

    private async Task<object?> GetMostUsedPromotion()
    {
        return await db.Promotions
            .Where(p => p.UsedCount > 0)
            .OrderByDescending(p => p.UsedCount)
            .Select(p => new { p.Name, p.Code, p.UsedCount })
            .FirstOrDefaultAsync();
    }

    // POST: /api/admin/promotions/validate/{code}
    [HttpPost("validate/{code}")]
    public async Task<IActionResult> ValidatePromotionCode(string code, [FromBody] decimal orderAmount)
    {
        var promotion = await db.Promotions
            .Where(p => p.Code == code.ToUpperInvariant() && p.IsActive && p.Status == PromotionStatus.Active)
            .FirstOrDefaultAsync();

        if (promotion == null)
            return BadRequest("Geçersiz promosyon kodu.");

        if (promotion.StartDate > DateTime.UtcNow)
            return BadRequest("Promosyon henüz başlamamış.");

        if (promotion.EndDate < DateTime.UtcNow)
            return BadRequest("Promosyon süresi dolmuş.");

        if (promotion.MaxUsageCount.HasValue && promotion.UsedCount >= promotion.MaxUsageCount)
            return BadRequest("Promosyon kullanım limiti aşılmış.");

        if (promotion.MinimumOrderAmount.HasValue && orderAmount < promotion.MinimumOrderAmount)
            return BadRequest($"Minimum sipariş tutarı {promotion.MinimumOrderAmount:C} olmalıdır.");

        var discountAmount = promotion.Type switch
        {
            PromotionType.Percentage => orderAmount * (promotion.Value / 100),
            PromotionType.FixedAmount => promotion.Value,
            PromotionType.FreeShipping => 0, // Shipping cost would be calculated separately
            _ => 0
        };

        return Ok(new
        {
            IsValid = true,
            PromotionName = promotion.Name,
            DiscountAmount = discountAmount,
            Type = promotion.Type.ToString()
        });
    }
}
