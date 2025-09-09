using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Application.DTOs;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(AppDbContext db) : ControllerBase
{
    // GET: /api/products
    [HttpGet]
    public async Task<ActionResult<object>> GetProducts(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        [FromQuery] int? categoryId = null,
        [FromQuery] string? search = null,
        [FromQuery] decimal? minPrice = null,
        [FromQuery] decimal? maxPrice = null,
        [FromQuery] string sortBy = "name",
        [FromQuery] string sortOrder = "asc")
    {
        var query = db.Products
            .Include(p => p.Category)
            .AsNoTracking()
            .AsQueryable();

        // Filtering
        if (categoryId.HasValue)
            query = query.Where(p => p.CategoryId == categoryId.Value);

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(p => p.Name.Contains(search) || p.Description.Contains(search));

        if (minPrice.HasValue)
            query = query.Where(p => p.Price >= minPrice.Value);

        if (maxPrice.HasValue)
            query = query.Where(p => p.Price <= maxPrice.Value);

        // Sorting
        query = sortBy.ToLower() switch
        {
            "price" => sortOrder.ToLower() == "desc" 
                ? query.OrderByDescending(p => p.Price)
                : query.OrderBy(p => p.Price),
            "newest" => query.OrderByDescending(p => p.Id),
            "name" => sortOrder.ToLower() == "desc"
                ? query.OrderByDescending(p => p.Name)
                : query.OrderBy(p => p.Name),
            _ => query.OrderBy(p => p.Name)
        };

        // Get total count for pagination
        var totalCount = await query.CountAsync();
        var totalPages = (int)Math.Ceiling((double)totalCount / pageSize);

        // Get paginated results
        var products = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(p => new ProductListDTO(
                p.Id,
                p.Name,
                p.Price,
                p.CategoryId,
                p.Category.Name,
                p.ImageUrl
            ))
            .ToListAsync();

        // Return paginated response
        return Ok(new
        {
            data = products,
            page = page,
            pageSize = pageSize,
            totalCount = totalCount,
            totalPages = totalPages
        });
    }

    // GET: /api/products/featured
    [HttpGet("featured")]
    public async Task<ActionResult<IEnumerable<ProductListDTO>>> GetFeaturedProducts([FromQuery] int limit = 8)
    {
        var products = await db.Products
            .Include(p => p.Category)
            .AsNoTracking()
            .OrderByDescending(p => p.Id) // Latest products as featured
            .Take(limit)
            .Select(p => new ProductListDTO(
                p.Id,
                p.Name,
                p.Price,
                p.CategoryId,
                p.Category.Name,
                p.ImageUrl
            ))
            .ToListAsync();

        return Ok(products);
    }

    // GET: /api/products/search
    [HttpGet("search")]
    public async Task<ActionResult<IEnumerable<ProductListDTO>>> SearchProducts([FromQuery] string q)
    {
        if (string.IsNullOrWhiteSpace(q))
            return Ok(new List<ProductListDTO>());

        var products = await db.Products
            .Include(p => p.Category)
            .AsNoTracking()
            .Where(p => p.Name.Contains(q) || p.Description.Contains(q) || p.Category.Name.Contains(q))
            .Take(20)
            .Select(p => new ProductListDTO(
                p.Id,
                p.Name,
                p.Price,
                p.CategoryId,
                p.Category.Name,
                p.ImageUrl
            ))
            .ToListAsync();

        return Ok(products);
    }

    // GET: /api/products/category/{categoryId}
    [HttpGet("category/{categoryId}")]
    public async Task<ActionResult<IEnumerable<ProductListDTO>>> GetProductsByCategory(
        int categoryId,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
    {
        var products = await db.Products
            .Include(p => p.Category)
            .AsNoTracking()
            .Where(p => p.CategoryId == categoryId)
            .OrderBy(p => p.Name)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(p => new ProductListDTO(
                p.Id,
                p.Name,
                p.Price,
                p.CategoryId,
                p.Category.Name,
                p.ImageUrl
            ))
            .ToListAsync();

        return Ok(products);
    }

    // GET: /api/products/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetProduct(int id)
    {
        var product = await db.Products
            .Include(p => p.Category)
            .AsNoTracking()
            .Where(p => p.Id == id)
            .Select(p => new {
                p.Id,
                p.Name,
                p.Description,
                p.Price,
                p.Stock,
                p.CategoryId,
                CategoryName = p.Category.Name,
                p.ImageUrl,
                imageUrls = new[] { p.ImageUrl }, // For compatibility with frontend
                specifications = new Dictionary<string, string>(), // Empty for now
                averageRating = 4.5, // Mock rating
                reviewCount = 0
            })
            .FirstOrDefaultAsync();

        return product is null ? NotFound() : Ok(product);
    }
}
