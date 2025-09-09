namespace ECommerce.Application.DTOs
{
    public record SiteSettingDTO(
        int Id,
        string Key,
        string? Value,
        string? Description
    );

    public record SiteSettingCreateDTO(
        string Key,
        string? Value,
        string? Description
    );

    public record SiteSettingUpdateDTO(
        string? Value,
        string? Description
    );

    public record CompanyInfoDTO(
        string CompanyName,
        string? CompanyDescription,
        string? Phone,
        string? Email,
        string? Address,
        string? WorkingHours,
        string? Website
    );

    public record StatisticsDTO(
        string HappyCustomers,
        string YearsExperience,
        string DeliveredProducts,
        string CustomerSatisfaction
    );

    public record TrustValuesDTO(
        string SecurityTitle,
        string SecurityDescription,
        string DeliveryTitle,
        string DeliveryDescription,
        string QualityTitle,
        string QualityDescription
    );

    public record ServicesDTO(
        string Support247Title,
        string Support247Description,
        string CorporateTitle,
        string CorporateDescription,
        string ConsultingTitle,
        string ConsultingDescription,
        string TechnicalTitle,
        string TechnicalDescription
    );

    public record CreateSiteSettingRequest(
        string Key,
        string? Value
    );

    public record UpdateSiteSettingRequest(
        string Key,
        string? Value
    );
}
