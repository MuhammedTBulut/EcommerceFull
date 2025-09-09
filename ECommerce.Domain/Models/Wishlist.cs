using System.ComponentModel.DataAnnotations;

namespace ECommerce.Domain.Models;

public class Wishlist // Favoriler
{
    public int Id { get; set; }

    // Kullanıcı -> Ürün ilişkisi (bir kullanıcı aynı ürünü 1 kez ekleyebilsin)
    public int UserId { get; set; }
    public int ProductId { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigations
    public User User { get; set; } = null!;
    public Product Product { get; set; } = null!;
}
