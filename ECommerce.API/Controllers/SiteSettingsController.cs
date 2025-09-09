using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;
using ECommerce.Infrastructure.Data;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SiteSettingsController(AppDbContext db) : ControllerBase
{
    // GET: api/sitesettings/company-info
    [AllowAnonymous]
    [HttpGet("company-info")]
    public async Task<ActionResult<CompanyInfoDTO>> GetCompanyInfo()
    {
        var settings = await db.SiteSettings
            .Where(s => new[] { "company_name", "company_description", "company_phone", 
                              "company_email", "company_address", "company_working_hours", "company_website" }
                        .Contains(s.Key))
            .ToListAsync();

        var companyInfo = new CompanyInfoDTO(
            CompanyName: settings.FirstOrDefault(s => s.Key == "company_name")?.Value ?? "Galaksi Market",
            CompanyDescription: settings.FirstOrDefault(s => s.Key == "company_description")?.Value ?? "Teknoloji ve inovasyonun buluşma noktası",
            Phone: settings.FirstOrDefault(s => s.Key == "company_phone")?.Value ?? "+90 (212) 555 0123",
            Email: settings.FirstOrDefault(s => s.Key == "company_email")?.Value ?? "info@galaksimarket.com",
            Address: settings.FirstOrDefault(s => s.Key == "company_address")?.Value ?? "Maslak Mah. Bilim Sok. No:15 Şişli/İstanbul",
            WorkingHours: settings.FirstOrDefault(s => s.Key == "company_working_hours")?.Value ?? "Hafta içi 09:00-18:00",
            Website: settings.FirstOrDefault(s => s.Key == "company_website")?.Value ?? "www.galaksimarket.com"
        );

        return Ok(companyInfo);
    }

    // GET: api/sitesettings/statistics
    [AllowAnonymous]
    [HttpGet("statistics")]
    public async Task<ActionResult<StatisticsDTO>> GetStatistics()
    {
        var settings = await db.SiteSettings
            .Where(s => new[] { "stat_happy_customers", "stat_years_experience", 
                              "stat_delivered_products", "stat_customer_satisfaction" }
                        .Contains(s.Key))
            .ToListAsync();

        var statistics = new StatisticsDTO(
            HappyCustomers: settings.FirstOrDefault(s => s.Key == "stat_happy_customers")?.Value ?? "500K+",
            YearsExperience: settings.FirstOrDefault(s => s.Key == "stat_years_experience")?.Value ?? "15",
            DeliveredProducts: settings.FirstOrDefault(s => s.Key == "stat_delivered_products")?.Value ?? "10M+",
            CustomerSatisfaction: settings.FirstOrDefault(s => s.Key == "stat_customer_satisfaction")?.Value ?? "99.8%"
        );

        return Ok(statistics);
    }

    // GET: api/sitesettings/trust-values
    [AllowAnonymous]
    [HttpGet("trust-values")]
    public async Task<ActionResult<TrustValuesDTO>> GetTrustValues()
    {
        var settings = await db.SiteSettings
            .Where(s => new[] { "trust_security_title", "trust_security_desc", "trust_delivery_title", 
                              "trust_delivery_desc", "trust_quality_title", "trust_quality_desc" }
                        .Contains(s.Key))
            .ToListAsync();

        var trustValues = new TrustValuesDTO(
            SecurityTitle: settings.FirstOrDefault(s => s.Key == "trust_security_title")?.Value ?? "Güvenli Alışveriş",
            SecurityDescription: settings.FirstOrDefault(s => s.Key == "trust_security_desc")?.Value ?? "SSL sertifikası ve 256-bit şifreleme ile tüm işlemleriniz güvende. PCI DSS uyumlu ödeme sistemi.",
            DeliveryTitle: settings.FirstOrDefault(s => s.Key == "trust_delivery_title")?.Value ?? "Hızlı Teslimat",
            DeliveryDescription: settings.FirstOrDefault(s => s.Key == "trust_delivery_desc")?.Value ?? "Türkiye geneli ücretsiz kargo. Aynı gün kargo seçeneği ile siparişiniz 24 saat içinde kapınızda.",
            QualityTitle: settings.FirstOrDefault(s => s.Key == "trust_quality_title")?.Value ?? "Kalite Garantisi",
            QualityDescription: settings.FirstOrDefault(s => s.Key == "trust_quality_desc")?.Value ?? "Tüm ürünlerimiz orijinal ve garantili. 30 gün koşulsuz iade hakkı ile risk almadan alışveriş yapın."
        );

        return Ok(trustValues);
    }

    // GET: api/sitesettings/services
    [AllowAnonymous]
    [HttpGet("services")]
    public async Task<ActionResult<ServicesDTO>> GetServices()
    {
        var settings = await db.SiteSettings
            .Where(s => new[] { "service_support_title", "service_support_desc", "service_corporate_title", 
                              "service_corporate_desc", "service_consulting_title", "service_consulting_desc",
                              "service_technical_title", "service_technical_desc" }
                        .Contains(s.Key))
            .ToListAsync();

        var services = new ServicesDTO(
            Support247Title: settings.FirstOrDefault(s => s.Key == "service_support_title")?.Value ?? "7/24 Destek",
            Support247Description: settings.FirstOrDefault(s => s.Key == "service_support_desc")?.Value ?? "Canlı destek hattımız ile her an yanınızdayız",
            CorporateTitle: settings.FirstOrDefault(s => s.Key == "service_corporate_title")?.Value ?? "Kurumsal Çözümler",
            CorporateDescription: settings.FirstOrDefault(s => s.Key == "service_corporate_desc")?.Value ?? "İşletmenize özel toplu alım ve özel fiyatlandırma",
            ConsultingTitle: settings.FirstOrDefault(s => s.Key == "service_consulting_title")?.Value ?? "Kişisel Danışmanlık",
            ConsultingDescription: settings.FirstOrDefault(s => s.Key == "service_consulting_desc")?.Value ?? "Uzman ekibimizle ürün seçiminde profesyonel destek",
            TechnicalTitle: settings.FirstOrDefault(s => s.Key == "service_technical_title")?.Value ?? "Teknik Servis",
            TechnicalDescription: settings.FirstOrDefault(s => s.Key == "service_technical_desc")?.Value ?? "Satış sonrası teknik destek ve bakım hizmetleri"
        );

        return Ok(services);
    }

    // Admin endpoints
    [Authorize(Roles = "Admin")]
    [HttpPost("company-info")]
    public async Task<IActionResult> UpdateCompanyInfo([FromBody] CompanyInfoDTO dto)
    {
        var settingsToUpdate = new Dictionary<string, string?>
        {
            { "company_name", dto.CompanyName },
            { "company_description", dto.CompanyDescription },
            { "company_phone", dto.Phone },
            { "company_email", dto.Email },
            { "company_address", dto.Address },
            { "company_working_hours", dto.WorkingHours },
            { "company_website", dto.Website }
        };

        await UpdateMultipleSettings(settingsToUpdate);
        return Ok(new { message = "Şirket bilgileri güncellendi" });
    }

    [Authorize(Roles = "Admin")]
    [HttpPost("statistics")]
    public async Task<IActionResult> UpdateStatistics([FromBody] StatisticsDTO dto)
    {
        var settingsToUpdate = new Dictionary<string, string?>
        {
            { "stat_happy_customers", dto.HappyCustomers },
            { "stat_years_experience", dto.YearsExperience },
            { "stat_delivered_products", dto.DeliveredProducts },
            { "stat_customer_satisfaction", dto.CustomerSatisfaction }
        };

        await UpdateMultipleSettings(settingsToUpdate);
        return Ok(new { message = "İstatistikler güncellendi" });
    }

    [Authorize(Roles = "Admin")]
    [HttpPost("trust-values")]
    public async Task<IActionResult> UpdateTrustValues([FromBody] TrustValuesDTO dto)
    {
        var settingsToUpdate = new Dictionary<string, string?>
        {
            { "trust_security_title", dto.SecurityTitle },
            { "trust_security_desc", dto.SecurityDescription },
            { "trust_delivery_title", dto.DeliveryTitle },
            { "trust_delivery_desc", dto.DeliveryDescription },
            { "trust_quality_title", dto.QualityTitle },
            { "trust_quality_desc", dto.QualityDescription }
        };

        await UpdateMultipleSettings(settingsToUpdate);
        return Ok(new { message = "Güven değerleri güncellendi" });
    }

    [Authorize(Roles = "Admin")]
    [HttpPost("services")]
    public async Task<IActionResult> UpdateServices([FromBody] ServicesDTO dto)
    {
        var settingsToUpdate = new Dictionary<string, string?>
        {
            { "service_support_title", dto.Support247Title },
            { "service_support_desc", dto.Support247Description },
            { "service_corporate_title", dto.CorporateTitle },
            { "service_corporate_desc", dto.CorporateDescription },
            { "service_consulting_title", dto.ConsultingTitle },
            { "service_consulting_desc", dto.ConsultingDescription },
            { "service_technical_title", dto.TechnicalTitle },
            { "service_technical_desc", dto.TechnicalDescription }
        };

        await UpdateMultipleSettings(settingsToUpdate);
        return Ok(new { message = "Hizmetler güncellendi" });
    }

    // GET: api/sitesettings (for admin panel list)
    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<ActionResult> GetAllSettings([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        var totalCount = await db.SiteSettings.CountAsync();
        var settings = await db.SiteSettings
            .OrderBy(s => s.Key)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(s => new { 
                id = s.Id, 
                key = s.Key, 
                value = s.Value, 
                createdAt = s.CreatedAt, 
                updatedAt = s.UpdatedAt 
            })
            .ToListAsync();

        return Ok(new { 
            data = settings, 
            total = totalCount 
        });
    }

    // GET: api/sitesettings/{id} (for admin panel detail)
    [Authorize(Roles = "Admin")]
    [HttpGet("{id}")]
    public async Task<ActionResult> GetSetting(int id)
    {
        var setting = await db.SiteSettings.FindAsync(id);
        if (setting == null)
            return NotFound();

        return Ok(new { 
            id = setting.Id, 
            key = setting.Key, 
            value = setting.Value, 
            createdAt = setting.CreatedAt, 
            updatedAt = setting.UpdatedAt 
        });
    }

    // POST: api/sitesettings (for admin panel create)
    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult> CreateSetting([FromBody] CreateSiteSettingRequest request)
    {
        var setting = new SiteSetting
        {
            Key = request.Key,
            Value = request.Value,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        db.SiteSettings.Add(setting);
        await db.SaveChangesAsync();

        return Ok(new { 
            id = setting.Id, 
            key = setting.Key, 
            value = setting.Value, 
            createdAt = setting.CreatedAt, 
            updatedAt = setting.UpdatedAt 
        });
    }

    // PUT: api/sitesettings/{id} (for admin panel update)
    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public async Task<ActionResult> UpdateSetting(int id, [FromBody] UpdateSiteSettingRequest request)
    {
        var setting = await db.SiteSettings.FindAsync(id);
        if (setting == null)
            return NotFound();

        setting.Key = request.Key;
        setting.Value = request.Value;
        setting.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync();

        return Ok(new { 
            id = setting.Id, 
            key = setting.Key, 
            value = setting.Value, 
            createdAt = setting.CreatedAt, 
            updatedAt = setting.UpdatedAt 
        });
    }

    // DELETE: api/sitesettings/{id} (for admin panel delete)
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteSetting(int id)
    {
        var setting = await db.SiteSettings.FindAsync(id);
        if (setting == null)
            return NotFound();

        db.SiteSettings.Remove(setting);
        await db.SaveChangesAsync();

        return NoContent();
    }

    private async Task UpdateMultipleSettings(Dictionary<string, string?> settings)
    {
        foreach (var (key, value) in settings)
        {
            var existing = await db.SiteSettings.FirstOrDefaultAsync(s => s.Key == key);
            if (existing != null)
            {
                existing.Value = value;
                existing.UpdatedAt = DateTime.UtcNow;
            }
            else
            {
                db.SiteSettings.Add(new SiteSetting
                {
                    Key = key,
                    Value = value,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                });
            }
        }

        await db.SaveChangesAsync();
    }
}
