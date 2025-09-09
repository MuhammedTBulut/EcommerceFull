using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Models;
using ECommerce.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace ECommerce.API;

public static class SeedData
{
    public static async Task SeedAsync(AppDbContext context)
    {
        // Ensure database is created
        await context.Database.EnsureCreatedAsync();

        // Seed basic data only
        if (!await context.Promotions.AnyAsync())
        {
            var promotions = new List<Promotion>
            {
                new()
                {
                    Name = "Yaz Sonu İndirimi",
                    Description = "Tüm yaz koleksiyonunda %30 indirim fırsatı",
                    Code = "YAZ30",
                    Type = PromotionType.Percentage,
                    Value = 30,
                    MinimumOrderAmount = 500,
                    MaxUsageCount = 1000,
                    StartDate = DateTime.UtcNow.AddDays(-10),
                    EndDate = DateTime.UtcNow.AddDays(20),
                    Status = PromotionStatus.Active,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow.AddDays(-15),
                    UpdatedAt = DateTime.UtcNow.AddDays(-10)
                },
                new()
                {
                    Name = "Yeni Üye Hoş Geldin Bonusu",
                    Description = "İlk alışverişinizde 50 TL indirim",
                    Code = "HOSGELDIN50",
                    Type = PromotionType.FixedAmount,
                    Value = 50,
                    MinimumOrderAmount = 200,
                    MaxUsageCount = 500,
                    StartDate = DateTime.UtcNow.AddDays(-30),
                    EndDate = DateTime.UtcNow.AddDays(60),
                    Status = PromotionStatus.Active,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow.AddDays(-35),
                    UpdatedAt = DateTime.UtcNow.AddDays(-30)
                },
                new()
                {
                    Name = "Flash Sale Geçmiş",
                    Description = "24 saatlik flash sale kampanyası (sona erdi)",
                    Code = "FLASH24",
                    Type = PromotionType.Percentage,
                    Value = 40,
                    MinimumOrderAmount = 300,
                    MaxUsageCount = 100,
                    StartDate = DateTime.UtcNow.AddDays(-20),
                    EndDate = DateTime.UtcNow.AddDays(-19),
                    Status = PromotionStatus.Expired,
                    IsActive = false,
                    CreatedAt = DateTime.UtcNow.AddDays(-25),
                    UpdatedAt = DateTime.UtcNow.AddDays(-19)
                }
            };

            await context.Promotions.AddRangeAsync(promotions);
        }

        // Seed basic Hero Sections
        if (!await context.HeroSections.AnyAsync())
        {
            var heroSections = new List<HeroSection>
            {
                new()
                {
                    Title = "Yaz Sonu Büyük İndirim",
                    Subtitle = "Seçili ürünlerde %50'ye varan indirimler",
                    Description = "Yaz koleksiyonumuzda muhteşem fırsatlar sizi bekliyor. Hemen keşfedin!",
                    ImageUrl = "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
                    DisplayOrder = 1,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow.AddDays(-10),
                    UpdatedAt = DateTime.UtcNow.AddDays(-5)
                },
                new()
                {
                    Title = "Yeni Koleksiyon Geldi",
                    Subtitle = "2025 Sonbahar/Kış Trendleri",
                    Description = "Mevsimin en trend parçaları artık mağazalarımızda",
                    ImageUrl = "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04",
                    DisplayOrder = 2,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow.AddDays(-7),
                    UpdatedAt = DateTime.UtcNow.AddDays(-3)
                }
            };

            await context.HeroSections.AddRangeAsync(heroSections);
        }

        // Seed basic Site Settings
        if (!await context.SiteSettings.AnyAsync())
        {
            var siteSettings = new List<SiteSetting>
            {
                new()
                {
                    Key = "site_name",
                    Value = "E-Commerce Mağaza",
                    Description = "Site adı",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new()
                {
                    Key = "contact_email",
                    Value = "info@ecommerce.com",
                    Description = "İletişim e-posta adresi",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new()
                {
                    Key = "contact_phone",
                    Value = "+90 212 555 0123",
                    Description = "İletişim telefon numarası",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new()
                {
                    Key = "free_shipping_threshold",
                    Value = "500",
                    Description = "Ücretsiz kargo minimum tutarı (TL)",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                }
            };

            await context.SiteSettings.AddRangeAsync(siteSettings);
        }

        // Seed Support Tickets
        if (!await context.SupportTickets.AnyAsync())
        {
            var supportTickets = new List<SupportTicket>
            {
                new()
                {
                    UserId = 1, // Assuming user ID 1 exists
                    Subject = "Sipariş İptali Talebi",
                    Description = "Merhaba, 15 Ocak tarihinde verdiğim #12345 numaralı siparişimi iptal etmek istiyorum. Henüz kargoya verilmemiş görünüyor.",
                    Status = SupportTicketStatus.Open,
                    Priority = SupportTicketPriority.Medium,
                    Category = "Sipariş",
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new()
                {
                    UserId = 2,
                    Subject = "Ürün İade Süreci",
                    Description = "Aldığım elbise bedenime uymadı. İade sürecini başlatmak istiyorum. Fatura ve ürün fotoğraflarını ekledim.",
                    Status = SupportTicketStatus.InProgress,
                    Priority = SupportTicketPriority.High,
                    Category = "İade",
                    CreatedAt = DateTime.UtcNow.AddDays(-5),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new()
                {
                    UserId = 3,
                    Subject = "Ödeme Sorunu",
                    Description = "Kredi kartımdan para çekildi ama sipariş oluşmadı. Lütfen yardımcı olabilir misiniz?",
                    Status = SupportTicketStatus.Resolved,
                    Priority = SupportTicketPriority.High,
                    Category = "Ödeme",
                    CreatedAt = DateTime.UtcNow.AddDays(-7),
                    UpdatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new()
                {
                    UserId = 4,
                    Subject = "Kargo Takibi",
                    Description = "3 gündür kargo takip numarasında güncelleme yok. Siparişim nerede?",
                    Status = SupportTicketStatus.Open,
                    Priority = SupportTicketPriority.Low,
                    Category = "Kargo",
                    CreatedAt = DateTime.UtcNow.AddDays(-2),
                    UpdatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new()
                {
                    UserId = 5,
                    Subject = "Promosyon Kodu Sorunu",
                    Description = "HOSGELDIN50 kodunu kullanmaya çalışıyorum ama geçersiz diyor. Yardımcı olabilir misiniz?",
                    Status = SupportTicketStatus.Closed,
                    Priority = SupportTicketPriority.Low,
                    Category = "Promosyon",
                    CreatedAt = DateTime.UtcNow.AddDays(-10),
                    UpdatedAt = DateTime.UtcNow.AddDays(-8)
                }
            };

            await context.SupportTickets.AddRangeAsync(supportTickets);
        }

        // Seed User Activities
        if (!await context.UserActivities.AnyAsync())
        {
            var userActivities = new List<UserActivity>
            {
                new()
                {
                    UserId = 1,
                    ActivityType = UserActivityType.Login,
                    Description = "Admin kullanıcısı sisteme giriş yaptı",
                    IPAddress = "192.168.1.100",
                    UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                    Metadata = "{\"location\":\"Istanbul, Turkey\",\"deviceType\":\"desktop\"}",
                    CreatedAt = DateTime.UtcNow.AddHours(-2)
                },
                new()
                {
                    UserId = 1,
                    ActivityType = UserActivityType.ProductView,
                    Description = "Yeni promosyon oluşturuldu: YAZ30",
                    IPAddress = "192.168.1.100",
                    UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                    Metadata = "{\"promotionCode\":\"YAZ30\",\"discountType\":\"Percentage\",\"value\":30}",
                    CreatedAt = DateTime.UtcNow.AddHours(-4)
                },
                new()
                {
                    UserId = 2,
                    ActivityType = UserActivityType.Login,
                    Description = "Müşteri sisteme giriş yaptı",
                    IPAddress = "192.168.1.105",
                    UserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
                    Metadata = "{\"registrationMethod\":\"email\",\"deviceType\":\"mobile\"}",
                    CreatedAt = DateTime.UtcNow.AddDays(-1)
                },
                new()
                {
                    UserId = 3,
                    ActivityType = UserActivityType.OrderCreate,
                    Description = "Sipariş tamamlandı - Toplam: 750 TL",
                    IPAddress = "192.168.1.110",
                    UserAgent = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
                    Metadata = "{\"orderId\":\"ORD-2025-001\",\"amount\":750,\"itemCount\":3,\"paymentMethod\":\"credit_card\"}",
                    CreatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new()
                {
                    UserId = 1,
                    ActivityType = UserActivityType.ProfileUpdate,
                    Description = "Ana sayfa banner güncellendi",
                    IPAddress = "192.168.1.100",
                    UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                    Metadata = "{\"sectionId\":1,\"oldTitle\":\"Eski Başlık\",\"newTitle\":\"Yaz Sonu Büyük İndirim\"}",
                    CreatedAt = DateTime.UtcNow.AddDays(-3)
                },
                new()
                {
                    UserId = 4,
                    ActivityType = UserActivityType.ProductView,
                    Description = "Ürün detay sayfası görüntülendi",
                    IPAddress = "192.168.1.120",
                    UserAgent = "Mozilla/5.0 (Android 13; Mobile; rv:109.0)",
                    Metadata = "{\"productId\":\"PRD-001\",\"category\":\"clothing\",\"viewDuration\":120}",
                    CreatedAt = DateTime.UtcNow.AddHours(-6)
                },
                new()
                {
                    UserId = 5,
                    ActivityType = UserActivityType.TicketCreate,
                    Description = "Yeni destek talebi oluşturuldu",
                    IPAddress = "192.168.1.125",
                    UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0)",
                    Metadata = "{\"ticketSubject\":\"Promosyon Kodu Sorunu\",\"category\":\"Promosyon\"}",
                    CreatedAt = DateTime.UtcNow.AddDays(-5)
                },
                new()
                {
                    UserId = 2,
                    ActivityType = UserActivityType.CartAdd,
                    Description = "Ürün sepete eklendi",
                    IPAddress = "192.168.1.105",
                    UserAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
                    Metadata = "{\"productId\":\"PRD-002\",\"quantity\":2,\"price\":199.99}",
                    CreatedAt = DateTime.UtcNow.AddHours(-12)
                }
            };

            await context.UserActivities.AddRangeAsync(userActivities);
        }

        // Seed Banners
        if (!await context.Banners.AnyAsync())
        {
            var banners = new List<Banner>
            {
                new()
                {
                    Title = "Yaz Sonu Büyük İndirim",
                    Description = "Tüm yaz koleksiyonunda %50'ye varan indirimler. Sınırlı süre!",
                    ImageUrl = "/images/banners/summer-sale-banner.jpg",
                    LinkUrl = "/collections/summer-sale",
                    IsActive = true,
                    DisplayOrder = 1,
                    StartDate = DateTime.UtcNow.AddDays(-5),
                    EndDate = DateTime.UtcNow.AddDays(15),
                    CreatedAt = DateTime.UtcNow.AddDays(-10)
                },
                new()
                {
                    Title = "Yeni Koleksiyon Geldi",
                    Description = "2025 İlkbahar koleksiyonu mağazalarımızda. Keşfetmek için tıklayın!",
                    ImageUrl = "/images/banners/new-collection-banner.jpg",
                    LinkUrl = "/collections/spring-2025",
                    IsActive = true,
                    DisplayOrder = 2,
                    StartDate = DateTime.UtcNow,
                    EndDate = DateTime.UtcNow.AddDays(30),
                    CreatedAt = DateTime.UtcNow.AddDays(-2)
                },
                new()
                {
                    Title = "Ücretsiz Kargo",
                    Description = "500 TL ve üzeri alışverişlerde ücretsiz kargo fırsatı",
                    ImageUrl = "/images/banners/free-shipping-banner.jpg",
                    LinkUrl = "/shipping-info",
                    IsActive = true,
                    DisplayOrder = 3,
                    StartDate = DateTime.UtcNow.AddDays(-30),
                    EndDate = null, // Süresiz
                    CreatedAt = DateTime.UtcNow.AddDays(-30)
                },
                new()
                {
                    Title = "Black Friday Hazırlıkları",
                    Description = "Bu cuma büyük indirimler başlıyor. Favori ürünlerinizi listenize ekleyin!",
                    ImageUrl = "/images/banners/black-friday-banner.jpg",
                    LinkUrl = "/collections/black-friday",
                    IsActive = false, // Henüz aktif değil
                    DisplayOrder = 4,
                    StartDate = DateTime.UtcNow.AddDays(7),
                    EndDate = DateTime.UtcNow.AddDays(14),
                    CreatedAt = DateTime.UtcNow.AddDays(-1)
                }
            };

            await context.Banners.AddRangeAsync(banners);
        }

        await context.SaveChangesAsync();
    }
}
