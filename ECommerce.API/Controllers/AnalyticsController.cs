using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Application.DTOs;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class AnalyticsController(AppDbContext db) : ControllerBase
{
    [HttpGet("overview")]
    public async Task<ActionResult<AnalyticsOverviewDTO>> GetOverview()
    {
        var now = DateTime.UtcNow;
        var sevenDaysAgo = now.AddDays(-6).Date;

        // Orders with items
        var ordersQuery = db.Orders.Include(o => o.Items).ThenInclude(i => i.Product).AsNoTracking();
        var orders = await ordersQuery.ToListAsync();

        decimal totalRevenue = orders.Sum(o => o.TotalAmount != 0 ? o.TotalAmount : o.Items.Sum(i => (i.UnitPrice != 0 ? i.UnitPrice : i.Product.Price) * i.Quantity));
        int totalOrders = orders.Count;
        int totalCustomers = orders.Select(o => o.UserId).Distinct().Count();
        decimal avgOrderValue = totalOrders == 0 ? 0 : Math.Round(totalRevenue / totalOrders, 2);

        var last7Days = orders
            .Where(o => o.CreatedAt.Date >= sevenDaysAgo)
            .GroupBy(o => o.CreatedAt.Date)
            .Select(g => new DailySalesPointDTO(
                g.Key,
                g.Sum(o => o.TotalAmount != 0 ? o.TotalAmount : o.Items.Sum(i => (i.UnitPrice != 0 ? i.UnitPrice : i.Product.Price) * i.Quantity)),
                g.Count()
            ))
            .OrderBy(p => p.Date)
            .ToList();

        var topProducts = orders
            .SelectMany(o => o.Items)
            .GroupBy(i => new { i.ProductId, i.Product.Name })
            .Select(g => new TopProductDTO(
                g.Key.ProductId,
                g.Key.Name,
                g.Sum(i => i.Quantity),
                g.Sum(i => (i.UnitPrice != 0 ? i.UnitPrice : i.Product.Price) * i.Quantity)
            ))
            .OrderByDescending(p => p.QuantitySold)
            .Take(5)
            .ToList();

        var overview = new AnalyticsOverviewDTO(
            new SalesSummaryDTO(totalRevenue, totalOrders, totalCustomers, avgOrderValue),
            topProducts,
            last7Days
        );

        return Ok(overview);
    }
}
