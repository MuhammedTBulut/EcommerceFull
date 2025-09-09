using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Models;
using Microsoft.AspNetCore.Authorization;

namespace ECommerce.API.Controllers.Admin
{
    [Authorize]
    [ApiController]
    [Route("api/admin/[controller]")]
    public class BannersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BannersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Banner>>> GetBanners()
        {
            try
            {
                var banners = await _context.Banners
                    .OrderBy(b => b.DisplayOrder)
                    .ToListAsync();
                return Ok(banners);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Bannerlar yüklenirken hata oluştu.", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Banner>> GetBanner(int id)
        {
            try
            {
                var banner = await _context.Banners.FindAsync(id);
                if (banner == null)
                {
                    return NotFound(new { message = "Banner bulunamadı." });
                }
                return Ok(banner);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Banner yüklenirken hata oluştu.", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<ActionResult<Banner>> CreateBanner(Banner banner)
        {
            try
            {
                banner.CreatedAt = DateTime.UtcNow;
                _context.Banners.Add(banner);
                await _context.SaveChangesAsync();
                return CreatedAtAction(nameof(GetBanner), new { id = banner.Id }, banner);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Banner oluşturulurken hata oluştu.", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBanner(int id, Banner banner)
        {
            if (id != banner.Id)
            {
                return BadRequest(new { message = "ID uyumsuzluğu." });
            }

            try
            {
                var existingBanner = await _context.Banners.FindAsync(id);
                if (existingBanner == null)
                {
                    return NotFound(new { message = "Banner bulunamadı." });
                }

                existingBanner.Title = banner.Title;
                existingBanner.Description = banner.Description;
                existingBanner.ImageUrl = banner.ImageUrl;
                existingBanner.LinkUrl = banner.LinkUrl;
                existingBanner.IsActive = banner.IsActive;
                existingBanner.DisplayOrder = banner.DisplayOrder;
                existingBanner.StartDate = banner.StartDate;
                existingBanner.EndDate = banner.EndDate;

                await _context.SaveChangesAsync();
                return Ok(existingBanner);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Banner güncellenirken hata oluştu.", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBanner(int id)
        {
            try
            {
                var banner = await _context.Banners.FindAsync(id);
                if (banner == null)
                {
                    return NotFound(new { message = "Banner bulunamadı." });
                }

                _context.Banners.Remove(banner);
                await _context.SaveChangesAsync();
                return Ok(new { message = "Banner başarıyla silindi." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Banner silinirken hata oluştu.", error = ex.Message });
            }
        }
    }
}
