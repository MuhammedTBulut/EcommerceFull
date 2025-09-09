namespace ECommerce.Application.DTOs;

public record SalesSummaryDTO(decimal TotalRevenue, int TotalOrders, int TotalCustomers, decimal AvgOrderValue);
public record DailySalesPointDTO(DateTime Date, decimal Revenue, int Orders);
public record TopProductDTO(int ProductId, string Name, int QuantitySold, decimal Revenue);
public record AnalyticsOverviewDTO(SalesSummaryDTO Summary, IEnumerable<TopProductDTO> TopProducts, IEnumerable<DailySalesPointDTO> Last7Days);
