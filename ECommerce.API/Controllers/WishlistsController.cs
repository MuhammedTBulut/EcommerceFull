using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Models;
using ECommerce.Application.DTOs;
using System.Security.Claims;

namespace ECommerce.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class WishlistsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public WishlistsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/wishlists
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductListDTO>>> GetWishlist()
        {
            var userId = GetCurrentUserId();

            var wishlistItems = await _context.Wishlists
                .Include(w => w.Product)
                .ThenInclude(p => p.Category)
                .Where(w => w.UserId == userId)
                .Select(w => new ProductListDTO(
                    w.Product.Id,
                    w.Product.Name,
                    w.Product.Price,
                    w.Product.CategoryId,
                    w.Product.Category.Name,
                    w.Product.ImageUrl
                ))
                .ToListAsync();

            return Ok(wishlistItems);
        }

        // POST: api/wishlists/{productId}
        [HttpPost("{productId}")]
        public async Task<IActionResult> AddToWishlist(int productId)
        {
            var userId = GetCurrentUserId();

            var existingItem = await _context.Wishlists
                .FirstOrDefaultAsync(w => w.UserId == userId && w.ProductId == productId);

            if (existingItem != null)
            {
                return Conflict(new { message = "Product already in wishlist" });
            }

            var product = await _context.Products.FindAsync(productId);
            if (product == null)
            {
                return NotFound(new { message = "Product not found" });
            }

            var wishlistItem = new Wishlist
            {
                UserId = userId,
                ProductId = productId,
                CreatedAt = DateTime.UtcNow
            };

            _context.Wishlists.Add(wishlistItem);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Product added to wishlist" });
        }

        // DELETE: api/wishlists/{productId}
        [HttpDelete("{productId}")]
        public async Task<IActionResult> RemoveFromWishlist(int productId)
        {
            var userId = GetCurrentUserId();

            var wishlistItem = await _context.Wishlists
                .FirstOrDefaultAsync(w => w.UserId == userId && w.ProductId == productId);

            if (wishlistItem == null)
            {
                return NotFound(new { message = "Product not found in wishlist" });
            }

            _context.Wishlists.Remove(wishlistItem);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Product removed from wishlist" });
        }

        // GET: api/wishlists/check/{productId}
        [HttpGet("check/{productId}")]
        public async Task<ActionResult<bool>> CheckIfInWishlist(int productId)
        {
            var userId = GetCurrentUserId();

            var isInWishlist = await _context.Wishlists
                .AnyAsync(w => w.UserId == userId && w.ProductId == productId);

            return Ok(isInWishlist);
        }

        private int GetCurrentUserId()
        {
            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return int.Parse(userIdClaim!);
        }
    }
}