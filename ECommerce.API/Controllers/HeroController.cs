using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/hero-sections")]
public class HeroController : ControllerBase
{
    private readonly AppDbContext _context;

    public HeroController(AppDbContext context)
    {
        _context = context;
    }

    // Public endpoint for storefront
    [HttpGet]
    public async Task<ActionResult<IEnumerable<HeroSection>>> GetActiveHeroSections()
    {
        var heroes = await _context.HeroSections
            .Where(h => h.IsActive)
            .OrderBy(h => h.DisplayOrder)
            .ToListAsync();

        return Ok(heroes);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<HeroSectionDTO>> GetHeroSection(int id)
    {
        var hero = await _context.HeroSections
            .Where(h => h.Id == id && h.IsActive)
            .FirstOrDefaultAsync();

        if (hero == null)
        {
            return NotFound();
        }

        var dto = new HeroSectionDTO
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

        return Ok(dto);
    }
}