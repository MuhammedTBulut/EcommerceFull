using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Builder; // Added this namespace for WebApplication
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;
using ECommerce.Infrastructure.Data;
using ECommerce.Application.Services.Interfaces;
using ECommerce.Application.Services;
using ECommerce.Domain.Models;
using ECommerce.Domain.Enums;
using Microsoft.AspNetCore.Identity;
using ECommerce.API;

var builder = WebApplication.CreateBuilder(args);

// 1. PostgreSQL veritabanı bağlantısı
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. JWT Authentication (Token Doğrulama)
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!)
            ),
            RoleClaimType = ClaimTypes.Role,
            ClockSkew = TimeSpan.Zero
        };
    });

// 3. Yetkilendirme
builder.Services.AddAuthorization();

// 4. Password Hasher servisi
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

// 5. CORS Ayarı (Next.js'den erişim için)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// 6. Swagger (API Dokümantasyonu + JWT desteği)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(config =>
{
    config.SwaggerDoc("v1", new() { Title = "ECommerce API", Version = "v1" });

    config.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.Models.OpenApiSecurityScheme
    {
        Description = "JWT yetkilendirme: 'Bearer {token}' şeklinde girin",
        Name = "Authorization",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Type = Microsoft.OpenApi.Models.SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });

    config.AddSecurityRequirement(new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
    {
        {
            new Microsoft.OpenApi.Models.OpenApiSecurityScheme
            {
                Reference = new Microsoft.OpenApi.Models.OpenApiReference
                {
                    Type = Microsoft.OpenApi.Models.ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            new List<string>()
        }
    });
});

// 7. MVC Controller desteği
builder.Services.AddControllers();

// 8. Application Services (Password Validation)
builder.Services.AddScoped<IPasswordValidationService, PasswordValidationService>();

// 9. Memory Cache for performance optimization
builder.Services.AddMemoryCache();


var app = builder.Build();

// DEBUG AMAÇLI: Şifre hash örneği
var hash = BCrypt.Net.BCrypt.HashPassword("password123");
Console.WriteLine($"Hashed: {hash}");

// 1. Swagger (geliştirme modunda API test arayüzü)
app.UseSwagger();
app.UseSwaggerUI(config =>
{
    config.SwaggerEndpoint("/swagger/v1/swagger.json", "ECommerce API v1");
    config.RoutePrefix = string.Empty;
    config.DocumentTitle = "ECommerce API Dökümantasyonu";
});

// 🔐 2. Static Files → 3. CORS → 4. Authentication → 5. Authorization
app.UseStaticFiles();
app.UseCors("AllowAll");
app.UseAuthentication();
app.UseAuthorization();

// 5. Controller route mapping
app.MapControllers();

// Seed admin user
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var passwordHasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<User>>();
    
    // Create admin role if not exists
    var adminRole = context.Roles.FirstOrDefault(r => r.Name == "Admin");
    if (adminRole == null)
    {
        adminRole = new Role { Name = "Admin" };
        context.Roles.Add(adminRole);
        context.SaveChanges();
    }
    
    // Create admin user if not exists
    if (!context.Users.Any(u => u.Email == "admin@admin.com"))
    {
        var admin = new User
        {
            Email = "admin@admin.com",
            FullName = "Admin User",
            RoleId = adminRole.Id,
            PasswordHash = ""
        };
        admin.PasswordHash = passwordHasher.HashPassword(admin, "admin123");
        
        context.Users.Add(admin);
        context.SaveChanges();
        
        Console.WriteLine("✅ Admin user created: admin@admin.com / admin123");
    }
    
    // Seed additional data
    await SeedData.SeedAsync(context);
    Console.WriteLine("✅ Seed data completed");
}

app.Run();