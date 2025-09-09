using Microsoft.EntityFrameworkCore;
using ECommerce.Domain.Models;

namespace ECommerce.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<ProductComment> ProductComments => Set<ProductComment>();
    public DbSet<PaymentInfo> PaymentInfos => Set<PaymentInfo>();
    public DbSet<CartItem> CartItems => Set<CartItem>();
    public DbSet<SupportTicket> SupportTickets => Set<SupportTicket>();
    public DbSet<SupportTicketReply> SupportTicketReplies => Set<SupportTicketReply>();
    public DbSet<AppSetting> AppSettings => Set<AppSetting>();
    public DbSet<ActionLog> ActionLogs => Set<ActionLog>();
    public DbSet<Role> Roles { get; set; }
    public DbSet<Permission> Permissions => Set<Permission>();
    public DbSet<RolePermission> RolePermissions => Set<RolePermission>();
    public DbSet<UserActivity> UserActivities => Set<UserActivity>();
    public DbSet<HeroSection> HeroSections => Set<HeroSection>();
    public DbSet<SiteSetting> SiteSettings => Set<SiteSetting>();
    public DbSet<Promotion> Promotions => Set<Promotion>(); // Extended promotions
    public DbSet<Wishlist> Wishlists => Set<Wishlist>(); // Favorites
    public DbSet<Banner> Banners => Set<Banner>(); // Homepage banners

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // DateTime properties için UTC dönüşümü
        modelBuilder.Entity<User>(entity =>
        {
            entity.Property(e => e.BirthDate)
                .HasConversion(
                    v => v.HasValue ? DateTime.SpecifyKind(v.Value, DateTimeKind.Utc) : (DateTime?)null,
                    v => v.HasValue ? DateTime.SpecifyKind(v.Value, DateTimeKind.Utc) : (DateTime?)null
                );
        });

        // Wishlist: aynı kullanıcı aynı ürünü yalnızca bir kez ekleyebilsin
        modelBuilder.Entity<Wishlist>()
            .HasIndex(w => new { w.UserId, w.ProductId })
            .IsUnique();

        // Promotion indexes & constraints
        modelBuilder.Entity<Promotion>(entity =>
        {
            entity.HasIndex(p => p.Slug).HasDatabaseName("IX_Promotion_Slug");
            entity.HasIndex(p => new { p.IsActive, p.StartDate, p.EndDate });
            entity.Property(p => p.Value).HasPrecision(18, 2);
        });

        // RolePermission composite primary key
        modelBuilder.Entity<RolePermission>(entity =>
        {
            entity.HasKey(rp => new { rp.RoleId, rp.PermissionId });
        });
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var utcNow = DateTime.UtcNow;
        foreach (var entry in ChangeTracker.Entries())
        {
            if (entry.Entity is Promotion p && (entry.State == EntityState.Modified))
            {
                p.UpdatedAt = utcNow;
            }
            if (entry.Entity is HeroSection hs && entry.State == EntityState.Modified)
            {
                hs.UpdatedAt = utcNow;
            }
            if (entry.Entity is SiteSetting ss && entry.State == EntityState.Modified)
            {
                ss.UpdatedAt = utcNow;
            }
        }
        return base.SaveChangesAsync(cancellationToken);
    }
}