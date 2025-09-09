using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Models;
using ECommerce.Application.DTOs;

namespace ECommerce.API.Controllers.Admin;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class HeroSectionsController : ControllerBase
{
    private readonly AppDbContext _context;

    public HeroSectionsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<HeroSectionListResponse>> GetHeroSections([FromQuery] bool? activeOnly = null)
    {
        var query = _context.HeroSections.AsQueryable();

        if (activeOnly.HasValue && activeOnly.Value)
        {
            query = query.Where(h => h.IsActive);
        }

        var heroes = await query
            .OrderBy(h => h.DisplayOrder)
            .ThenByDescending(h => h.CreatedAt)
            .ToListAsync();

        var response = new HeroSectionListResponse
        {
            HeroSections = heroes.Select(MapToDTO).ToList()
        };

        return Ok(response);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<HeroSectionDTO>> GetHeroSection(int id)
    {
        var hero = await _context.HeroSections.FindAsync(id);

        if (hero == null)
        {
            return NotFound();
        }

        return Ok(MapToDTO(hero));
    }

    [HttpPost]
    public async Task<ActionResult<HeroSectionDTO>> CreateHeroSection(CreateHeroSectionRequest request)
    {
        var hero = new HeroSection
        {
            Title = request.Title?.Trim(),
            Subtitle = request.Subtitle?.Trim(),
            Description = request.Description?.Trim(),
            PrimaryButtonText = request.PrimaryButtonText?.Trim(),
            PrimaryButtonUrl = request.PrimaryButtonUrl?.Trim(),
            SecondaryButtonText = request.SecondaryButtonText?.Trim(),
            SecondaryButtonUrl = request.SecondaryButtonUrl?.Trim(),
            ImageUrl = request.ImageUrl?.Trim(),
            MobileImageUrl = request.MobileImageUrl?.Trim(),
            Theme = request.Theme ?? "dark",
            IsActive = request.IsActive,
            DisplayOrder = request.DisplayOrder,
            ProductId = request.ProductId,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.HeroSections.Add(hero);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetHeroSection), new { id = hero.Id }, MapToDTO(hero));
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<HeroSectionDTO>> UpdateHeroSection(int id, UpdateHeroSectionRequest request)
    {
        var hero = await _context.HeroSections.FindAsync(id);

        if (hero == null)
        {
            return NotFound();
        }

        if (request.Title != null) hero.Title = request.Title.Trim();
        if (request.Subtitle != null) hero.Subtitle = request.Subtitle.Trim();
        if (request.Description != null) hero.Description = request.Description.Trim();
        if (request.PrimaryButtonText != null) hero.PrimaryButtonText = request.PrimaryButtonText.Trim();
        if (request.PrimaryButtonUrl != null) hero.PrimaryButtonUrl = request.PrimaryButtonUrl.Trim();
        if (request.SecondaryButtonText != null) hero.SecondaryButtonText = request.SecondaryButtonText.Trim();
        if (request.SecondaryButtonUrl != null) hero.SecondaryButtonUrl = request.SecondaryButtonUrl.Trim();
        if (request.ImageUrl != null) hero.ImageUrl = request.ImageUrl.Trim();
        if (request.MobileImageUrl != null) hero.MobileImageUrl = request.MobileImageUrl.Trim();
        if (request.Theme != null) hero.Theme = request.Theme;
        if (request.IsActive.HasValue) hero.IsActive = request.IsActive.Value;
        if (request.DisplayOrder.HasValue) hero.DisplayOrder = request.DisplayOrder.Value;
        if (request.ProductId.HasValue) hero.ProductId = request.ProductId.Value;

        hero.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(MapToDTO(hero));
    }

    [HttpPut("{id}/activate")]
    public async Task<ActionResult<HeroSectionDTO>> ToggleActive(int id, [FromBody] bool isActive)
    {
        var hero = await _context.HeroSections.FindAsync(id);

        if (hero == null)
        {
            return NotFound();
        }

        hero.IsActive = isActive;
        hero.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(MapToDTO(hero));
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteHeroSection(int id)
    {
        var hero = await _context.HeroSections.FindAsync(id);

        if (hero == null)
        {
            return NotFound();
        }

        _context.HeroSections.Remove(hero);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private static HeroSectionDTO MapToDTO(HeroSection hero)
    {
        return new HeroSectionDTO
        {
            Id = hero.Id,
            Title = hero.Title,
            Subtitle = hero.Subtitle,
            Description = hero.Description,
            PrimaryButtonText = hero.PrimaryButtonText,
            PrimaryButtonUrl = hero.PrimaryButtonUrl,
            SecondaryButtonText = hero.SecondaryButtonText,
            SecondaryButtonUrl = hero.SecondaryButtonUrl,
            ImageUrl = hero.ImageUrl,
            MobileImageUrl = hero.MobileImageUrl,
            Theme = hero.Theme,
            IsActive = hero.IsActive,
            DisplayOrder = hero.DisplayOrder,
            ProductId = hero.ProductId,
            ProductName = hero.ProductName,
            CreatedAt = hero.CreatedAt,
            UpdatedAt = hero.UpdatedAt
        };
    }
}
