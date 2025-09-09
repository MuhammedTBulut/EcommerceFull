using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using ECommerce.Domain.Enums;

namespace ECommerce.Domain.Models;

public class Promotion
{
    public int Id { get; set; }

    [Required, MaxLength(150)]
    public string Title { get; set; } = string.Empty; // Display title

    [MaxLength(150)]
    public string Name { get; set; } = string.Empty; // Alternative name for admin

    [MaxLength(160)]
    public string? Slug { get; set; } // URL/key identifier

    [MaxLength(50)]
    public string Code { get; set; } = string.Empty; // Promotion code for discounts

    [MaxLength(500)]
    public string? Description { get; set; }

    public PromotionType Type { get; set; } = PromotionType.Percentage;
    public DiscountMode DiscountMode { get; set; } = DiscountMode.Percentage;

    // Value meaning depends on DiscountMode (percent 0-100 or fixed amount)
    [Column(TypeName = "numeric(18,2)")]
    public decimal Value { get; set; }

    // Legacy simplified field retained for backward admin UI (maps to Value when percentage)
    [NotMapped]
    public decimal DiscountPercent
    {
        get => DiscountMode == DiscountMode.Percentage ? Value : 0;
        set
        {
            if (DiscountMode == DiscountMode.Percentage)
                Value = value;
        }
    }

    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public bool IsActive { get; set; } = true;
    public int Priority { get; set; } = 0; // Higher wins

    // Constraints
    public int? MaxGlobalUsage { get; set; }
    public int? MaxUsagePerUser { get; set; }
    public decimal? MinOrderSubtotal { get; set; }
    public decimal? MinimumOrderAmount { get; set; } // Alias for MinOrderSubtotal
    public int? MaxUsageCount { get; set; } // Alias for MaxGlobalUsage
    public int UsedCount { get; set; } = 0; // Track usage
    public bool Stackable { get; set; } = false;

    public PromotionStatus Status { get; set; } = PromotionStatus.Draft;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
