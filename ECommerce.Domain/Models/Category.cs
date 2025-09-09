
namespace ECommerce.Domain.Models;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string? ImageUrl { get; set; }
    public string? Description { get; set; }

    public ICollection<Product> Products { get; set; } = null!;
}
