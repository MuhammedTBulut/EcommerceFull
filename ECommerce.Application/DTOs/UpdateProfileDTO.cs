using System.ComponentModel.DataAnnotations;

namespace ECommerce.Application.DTOs
{
    public class UpdateProfileDTO
    {
        [StringLength(100, MinimumLength = 2, ErrorMessage = "Ad Soyad 2-100 karakter arasında olmalıdır.")]
        public string? FullName { get; set; }

        [EmailAddress(ErrorMessage = "Geçerli bir e-posta adresi giriniz.")]
        [StringLength(254, ErrorMessage = "E-posta adresi 254 karakterden uzun olamaz.")]
        public string? Email { get; set; }

        [StringLength(20, ErrorMessage = "Telefon numarası 20 karakterden uzun olamaz.")]
        public string? Phone { get; set; }
    }
}
