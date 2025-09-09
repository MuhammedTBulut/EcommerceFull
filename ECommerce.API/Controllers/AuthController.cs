using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using ECommerce.Application.DTOs;
using ECommerce.Infrastructure.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using ECommerce.Domain.Models;
using ECommerce.Application.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authorization;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(AppDbContext db, IConfiguration config, IPasswordValidationService passwordValidation, IPasswordHasher<User> passwordHasher) : ControllerBase
{
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDTO dto)
    {
        try
        {
            Console.WriteLine($"🔐 Login attempt for: {dto.Email}");

            var user = await db.Users
                .Include(u => u.Role) // 🔑 Rol bilgisi için Include
                .SingleOrDefaultAsync(x => x.Email == dto.Email);

            if (user == null)
            {
                Console.WriteLine($"❌ User not found: {dto.Email}");
                return Unauthorized("Invalid credentials.");
            }

            Console.WriteLine($"✅ User found: {user.FullName}, Role: {user.Role?.Name}");

            var verifyResult = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password);
            if (verifyResult == PasswordVerificationResult.Failed)
            {
                Console.WriteLine($"❌ Password verification failed for: {dto.Email}");
                return Unauthorized("Invalid credentials.");
            }

            Console.WriteLine($"✅ Password verified for: {dto.Email}");

            // JWT Claims oluştur
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.FullName),
                new Claim(ClaimTypes.Email, user.Email)
            };

            // Role claim'i ekle (null kontrolü ile)
            if (user.Role != null)
            {
                claims.Add(new Claim(ClaimTypes.Role, user.Role.Name));
                Console.WriteLine($"🎭 Role added to token: {user.Role.Name}");
            }
            else
            {
                Console.WriteLine($"⚠️ User has no role assigned: {user.Email}");
            }

            // JWT ayarlarını logla
            var jwtKey = config["Jwt:Key"];
            var jwtIssuer = config["Jwt:Issuer"];
            var jwtAudience = config["Jwt:Audience"];

            Console.WriteLine($"🔧 JWT Config - Key Length: {jwtKey?.Length}, Issuer: {jwtIssuer}, Audience: {jwtAudience}");

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddHours(3),
                Issuer = jwtIssuer,
                Audience = jwtAudience,
                SigningCredentials = creds
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);
            var tokenString = tokenHandler.WriteToken(token);

            Console.WriteLine($"✅ JWT Token created successfully");
            Console.WriteLine($"📏 Token length: {tokenString.Length}");
            Console.WriteLine($"🔤 Token preview: {tokenString.Substring(0, Math.Min(50, tokenString.Length))}...");

            return Ok(new { 
                token = tokenString,
                user = new {
                    id = user.Id,
                    fullName = user.FullName,
                    email = user.Email,
                    role = user.Role?.Name
                }
            });
        }
        catch (Exception ex)
        {
            Console.WriteLine($"🚫 Login error: {ex.Message}");
            Console.WriteLine($"📍 Stack trace: {ex.StackTrace}");
            return StatusCode(500, "Internal server error during login.");
        }
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] UserRegisterDTO dto)
    {
        try
        {
            // ModelState validation kontrolü
            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                
                return BadRequest(new { 
                    message = "Giriş bilgilerinde hata var.",
                    errors = errors,
                    success = false
                });
            }

            // Şifre güvenlik kontrolü
            var passwordValidationResult = await passwordValidation.ValidateAsync(dto.Password);
            if (!passwordValidationResult.IsValid)
            {
                return BadRequest(new { 
                    message = "Şifre güvenlik koşullarını karşılamıyor.",
                    errors = passwordValidationResult.Errors,
                    success = false
                });
            }

            // E-posta mevcut mu kontrolü
            bool emailExists = await db.Users.AnyAsync(u => u.Email == dto.Email);
            if (emailExists)
            {
                return BadRequest(new { 
                    message = "Bu e-posta adresi zaten kayıtlı.",
                    errors = new List<string> { "Bu e-posta adresi zaten kayıtlı." },
                    success = false
                });
            }

            // Şifre hash'leme
            var newUser = new User { Email = dto.Email, FullName = dto.FullName };
            var passwordHash = passwordHasher.HashPassword(newUser, dto.Password);

            // Customer rolünü bul
            var role = await db.Roles.FirstOrDefaultAsync(r => r.Name == "Customer");
            if (role == null)
            {
                Console.WriteLine("❌ Customer role not found in database");
                return StatusCode(500, new { 
                    message = "Sistem hatası oluştu. Lütfen daha sonra tekrar deneyin.",
                    errors = new List<string> { "Customer rolü bulunamadı." },
                    success = false
                });
            }

            // Yeni kullanıcı oluştur (update the existing newUser object)
            newUser.FullName = dto.FullName.Trim();
            newUser.Email = dto.Email.Trim().ToLowerInvariant();
            newUser.PasswordHash = passwordHash;
            newUser.RoleId = role.Id;
            newUser.BirthDate = dto.BirthDate;
            newUser.Gender = dto.Gender;

            db.Users.Add(newUser);
            await db.SaveChangesAsync();

            Console.WriteLine($"✅ New user registered successfully: {dto.Email}");

            return Ok(new { 
                message = "Kayıt başarıyla tamamlandı. Giriş yapabilirsiniz.",
                success = true 
            });
        }
        catch (Exception ex)
        {
            Console.WriteLine($"🚫 Registration error: {ex.Message}");
            Console.WriteLine($"📍 Stack trace: {ex.StackTrace}");
            
            return StatusCode(500, new { 
                message = "Kayıt sırasında bir hata oluştu. Lütfen daha sonra tekrar deneyin.",
                errors = new List<string> { "Sistem hatası oluştu." },
                success = false
            });
        }
    }

    [HttpPut("profile")]
    [Authorize]
    public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileDTO dto)
    {
        try
        {
            // Token'dan kullanıcı ID'sini al
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (userIdClaim == null)
            {
                return Unauthorized(new { message = "Kullanıcı kimliği bulunamadı." });
            }

            if (!int.TryParse(userIdClaim.Value, out int userId))
            {
                return Unauthorized(new { message = "Geçersiz kullanıcı kimliği." });
            }

            var user = await db.Users.FindAsync(userId);
            if (user == null)
            {
                return NotFound(new { message = "Kullanıcı bulunamadı." });
            }

            // Email değişikliği varsa, yeni email'in başka biri tarafından kullanılıp kullanılmadığını kontrol et
            if (!string.IsNullOrEmpty(dto.Email) && dto.Email.Trim().ToLowerInvariant() != user.Email)
            {
                var emailExists = await db.Users.AnyAsync(u => u.Email == dto.Email.Trim().ToLowerInvariant() && u.Id != userId);
                if (emailExists)
                {
                    return BadRequest(new { message = "Bu e-posta adresi zaten kullanılıyor." });
                }
                user.Email = dto.Email.Trim().ToLowerInvariant();
            }

            // Profil bilgilerini güncelle
            if (!string.IsNullOrEmpty(dto.FullName))
            {
                user.FullName = dto.FullName.Trim();
            }

            if (!string.IsNullOrEmpty(dto.Phone))
            {
                user.Phone = dto.Phone.Trim();
            }

            await db.SaveChangesAsync();

            return Ok(new { 
                message = "Profil bilgileri başarıyla güncellendi.",
                success = true,
                user = new {
                    id = user.Id,
                    fullName = user.FullName,
                    email = user.Email,
                    phone = user.Phone
                }
            });
        }
        catch (Exception ex)
        {
            Console.WriteLine($"🚫 Profile update error: {ex.Message}");
            return StatusCode(500, new { 
                message = "Profil güncellenirken bir hata oluştu.",
                success = false
            });
        }
    }
}