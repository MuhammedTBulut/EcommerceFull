using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Models;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Enums;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PromotionsController(AppDbContext db) : ControllerBase
{
    // Public aktif kampanyalar
    [AllowAnonymous]
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PromotionListDTO>>> GetActive([FromQuery] bool includeInactive = false)
    {
        var now = DateTime.UtcNow;
        var query = db.Promotions.AsNoTracking();
        if (!includeInactive)
            query = query.Where(p => p.IsActive && p.StartDate <= now && p.EndDate >= now);

        var list = await query
            .OrderBy(p => p.StartDate)
            .Select(p => new PromotionListDTO(p.Id, p.Title, p.DiscountMode == DiscountMode.Percentage ? p.Value : 0, p.IsActive, p.StartDate, p.EndDate))
            .ToListAsync();
        return Ok(list);
    }

    [AllowAnonymous]
    [HttpGet("{id}")]
    public async Task<ActionResult<PromotionDetailDTO>> Get(int id)
    {
        var p = await db.Promotions.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
        if (p is null) return NotFound();
        return Ok(new PromotionDetailDTO(p.Id, p.Title, p.Description, p.DiscountMode == DiscountMode.Percentage ? p.Value : 0, p.IsActive, p.StartDate, p.EndDate, p.CreatedAt, p.UpdatedAt));
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<int>> Create([FromBody] PromotionCreateDTO dto)
    {
        var entity = new Promotion
        {
            Title = dto.Title,
            Description = dto.Description,
            DiscountMode = DiscountMode.Percentage,
            Value = dto.DiscountPercent,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            IsActive = dto.IsActive,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        db.Promotions.Add(entity);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = entity.Id }, entity.Id);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] PromotionUpdateDTO dto)
    {
        var entity = await db.Promotions.FindAsync(id);
        if (entity is null) return NotFound();
        entity.Title = dto.Title;
        entity.Description = dto.Description;
        entity.DiscountMode = DiscountMode.Percentage;
        entity.Value = dto.DiscountPercent;
        entity.StartDate = dto.StartDate;
        entity.EndDate = dto.EndDate;
        entity.IsActive = dto.IsActive;
        entity.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await db.Promotions.FindAsync(id);
        if (entity is null) return NotFound();
        db.Promotions.Remove(entity);
        await db.SaveChangesAsync();
        return NoContent();
    }
}
