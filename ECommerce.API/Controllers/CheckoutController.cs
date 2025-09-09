using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Models;
using ECommerce.Domain.Enums;
using System.Security.Claims;

namespace ECommerce.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CheckoutController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CheckoutController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("process")]
        public async Task<IActionResult> ProcessCheckout([FromBody] CheckoutRequest request)
        {
            var userId = GetCurrentUserId();

            // Get cart items
            var cartItems = await _context.CartItems
                .Include(ci => ci.Product)
                .Where(ci => ci.UserId == userId)
                .ToListAsync();

            if (!cartItems.Any())
            {
                return BadRequest(new { message = "Cart is empty" });
            }

            // Stock validation
            foreach (var cartItem in cartItems)
            {
                if (cartItem.Product.Stock < cartItem.Quantity)
                {
                    return BadRequest(new { 
                        message = $"Insufficient stock for {cartItem.Product.Name}. Available: {cartItem.Product.Stock}" 
                    });
                }
            }

            // Calculate total
            var totalAmount = cartItems.Sum(ci => ci.Quantity * ci.Product.Price);

            // Create order
            var order = new Order
            {
                UserId = userId,
                Status = OrderStatus.Pending,
                TotalAmount = totalAmount,
                CreatedAt = DateTime.UtcNow,
                ShippingAddress = request.ShippingAddress,
                PaymentMethod = request.PaymentMethod,
                Items = cartItems.Select(ci => new OrderItem
                {
                    ProductId = ci.ProductId,
                    Quantity = ci.Quantity,
                    UnitPrice = ci.Product.Price
                }).ToList()
            };

            _context.Orders.Add(order);

            // Update stock
            foreach (var cartItem in cartItems)
            {
                cartItem.Product.Stock -= cartItem.Quantity;
            }

            // Clear cart
            _context.CartItems.RemoveRange(cartItems);

            await _context.SaveChangesAsync();

            return Ok(new 
            { 
                success = true,
                orderId = order.Id,
                totalAmount = totalAmount,
                message = "Order created successfully"
            });
        }

        [HttpGet("summary")]
        public async Task<IActionResult> GetCheckoutSummary()
        {
            var userId = GetCurrentUserId();

            var cartItems = await _context.CartItems
                .Include(ci => ci.Product)
                .Where(ci => ci.UserId == userId)
                .ToListAsync();

            if (!cartItems.Any())
            {
                return BadRequest(new { message = "Cart is empty" });
            }

            var summary = new
            {
                items = cartItems.Select(ci => new
                {
                    productId = ci.ProductId,
                    productName = ci.Product.Name,
                    price = ci.Product.Price,
                    quantity = ci.Quantity,
                    subtotal = ci.Quantity * ci.Product.Price
                }),
                subtotal = cartItems.Sum(ci => ci.Quantity * ci.Product.Price),
                shipping = 10.00m, // Fixed shipping cost
                tax = cartItems.Sum(ci => ci.Quantity * ci.Product.Price) * 0.18m, // 18% tax
                total = cartItems.Sum(ci => ci.Quantity * ci.Product.Price) * 1.18m + 10.00m
            };

            return Ok(summary);
        }

        private int GetCurrentUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            return int.Parse(userIdClaim?.Value ?? "0");
        }
    }

    public class CheckoutRequest
    {
        public string ShippingAddress { get; set; } = string.Empty;
        public string PaymentMethod { get; set; } = "Credit Card";
        public CustomerInfo? CustomerInfo { get; set; }
    }

    public class CustomerInfo
    {
        public string FullName { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
    }
}
