namespace ECommerce.Application.DTOs;

public record PromotionListDTO(int Id, string Title, decimal DiscountPercent, bool IsActive, DateTime StartDate, DateTime EndDate);
public record PromotionDetailDTO(int Id, string Title, string? Description, decimal DiscountPercent, bool IsActive, DateTime StartDate, DateTime EndDate, DateTime CreatedAt, DateTime UpdatedAt);
public record PromotionCreateDTO(string Title, string? Description, decimal DiscountPercent, DateTime StartDate, DateTime EndDate, bool IsActive = true);
public record PromotionUpdateDTO(string Title, string? Description, decimal DiscountPercent, DateTime StartDate, DateTime EndDate, bool IsActive);
