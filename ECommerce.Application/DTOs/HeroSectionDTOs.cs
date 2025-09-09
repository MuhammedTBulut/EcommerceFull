namespace ECommerce.Application.DTOs;

public class HeroSectionDTO
{
    public int Id { get; set; }
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Description { get; set; }
    public string? PrimaryButtonText { get; set; }
    public string? PrimaryButtonUrl { get; set; }
    public string? SecondaryButtonText { get; set; }
    public string? SecondaryButtonUrl { get; set; }
    public string? ImageUrl { get; set; }
    public string? MobileImageUrl { get; set; }
    public string? Theme { get; set; }
    public bool IsActive { get; set; }
    public int DisplayOrder { get; set; }
    public int? ProductId { get; set; }
    public string? ProductName { get; set; }
    public DateTime? CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}

public class CreateHeroSectionRequest
{
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Description { get; set; }
    public string? PrimaryButtonText { get; set; }
    public string? PrimaryButtonUrl { get; set; }
    public string? SecondaryButtonText { get; set; }
    public string? SecondaryButtonUrl { get; set; }
    public string? ImageUrl { get; set; }
    public string? MobileImageUrl { get; set; }
    public string? Theme { get; set; } = "dark";
    public bool IsActive { get; set; } = true;
    public int DisplayOrder { get; set; } = 1;
    public int? ProductId { get; set; }
}

public class UpdateHeroSectionRequest
{
    public string? Title { get; set; }
    public string? Subtitle { get; set; }
    public string? Description { get; set; }
    public string? PrimaryButtonText { get; set; }
    public string? PrimaryButtonUrl { get; set; }
    public string? SecondaryButtonText { get; set; }
    public string? SecondaryButtonUrl { get; set; }
    public string? ImageUrl { get; set; }
    public string? MobileImageUrl { get; set; }
    public string? Theme { get; set; }
    public bool? IsActive { get; set; }
    public int? DisplayOrder { get; set; }
    public int? ProductId { get; set; }
}

public class HeroSectionListResponse
{
    public List<HeroSectionDTO> HeroSections { get; set; } = new();
}
