using ECommerce.Domain.Enums;

namespace ECommerce.Application.DTOs;

// Pagination DTOs
public record PagedResult<T>(List<T> Data, int Total, int Page, int PageSize);

// Common Response DTOs
public record ApiResponse<T>(bool Success, T? Data, string? Message);
public record ApiResponse(bool Success, string? Message);
