using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.Application.DTOs;
using ECommerce.Domain.Models;
using ECommerce.Infrastructure.Data;

namespace ECommerce.API.Controllers.Admin;

[ApiController]
[Route("api/admin/roles")]
[Authorize(Roles = "Admin")]
public class AdminRolesController(AppDbContext db) : ControllerBase
{
    // GET: /api/admin/roles
    [HttpGet]
    public async Task<IActionResult> GetRoles()
    {
        var roles = await db.Roles
            .Include(r => r.RolePermissions)
            .ThenInclude(rp => rp.Permission)
            .AsNoTracking()
            .Select(r => new RoleDTO 
            {
                Id = r.Id,
                Name = r.Name,
                Description = r.Description,
                Permissions = r.RolePermissions.Select(rp => new PermissionDTO
                {
                    Id = rp.Permission.Id,
                    Name = rp.Permission.Name,
                    Description = rp.Permission.Description,
                    Category = rp.Permission.Category
                }).ToList()
            })
            .ToListAsync();

        return Ok(roles);
    }

    // GET: /api/admin/roles/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetRole(int id)
    {
        var role = await db.Roles
            .Include(r => r.RolePermissions)
            .ThenInclude(rp => rp.Permission)
            .Where(r => r.Id == id)
            .Select(r => new RoleDTO 
            {
                Id = r.Id,
                Name = r.Name,
                Description = r.Description,
                Permissions = r.RolePermissions.Select(rp => new PermissionDTO
                {
                    Id = rp.Permission.Id,
                    Name = rp.Permission.Name,
                    Description = rp.Permission.Description,
                    Category = rp.Permission.Category
                }).ToList()
            })
            .FirstOrDefaultAsync();

        if (role == null)
            return NotFound("Rol bulunamadı.");

        return Ok(role);
    }

    // POST: /api/admin/roles
    [HttpPost]
    public async Task<IActionResult> CreateRole([FromBody] CreateRoleDTO dto)
    {
        if (await db.Roles.AnyAsync(r => r.Name == dto.Name))
            return BadRequest("Bu rol adı zaten mevcut.");

        var role = new Role
        {
            Name = dto.Name,
            Description = dto.Description
        };

        db.Roles.Add(role);
        await db.SaveChangesAsync();

        // Add permissions if provided
        if (dto.PermissionIds?.Any() == true)
        {
            var rolePermissions = dto.PermissionIds.Select(permissionId => new RolePermission
            {
                RoleId = role.Id,
                PermissionId = permissionId
            }).ToList();

            db.RolePermissions.AddRange(rolePermissions);
            await db.SaveChangesAsync();
        }

        return Ok(new { message = "Rol başarıyla oluşturuldu.", roleId = role.Id });
    }

    // PUT: /api/admin/roles/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateRole(int id, [FromBody] UpdateRoleDTO dto)
    {
        var role = await db.Roles.FindAsync(id);
        if (role == null)
            return NotFound("Rol bulunamadı.");

        if (await db.Roles.AnyAsync(r => r.Name == dto.Name && r.Id != id))
            return BadRequest("Bu rol adı başka bir rol tarafından kullanılıyor.");

        role.Name = dto.Name;
        role.Description = dto.Description;

        // Update permissions
        var existingPermissions = await db.RolePermissions
            .Where(rp => rp.RoleId == id)
            .ToListAsync();

        db.RolePermissions.RemoveRange(existingPermissions);

        if (dto.PermissionIds?.Any() == true)
        {
            var newPermissions = dto.PermissionIds.Select(permissionId => new RolePermission
            {
                RoleId = id,
                PermissionId = permissionId
            }).ToList();

            db.RolePermissions.AddRange(newPermissions);
        }

        await db.SaveChangesAsync();

        return Ok("Rol başarıyla güncellendi.");
    }

    // DELETE: /api/admin/roles/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteRole(int id)
    {
        var role = await db.Roles.FindAsync(id);
        if (role == null)
            return NotFound("Rol bulunamadı.");

        // Check if role is assigned to any users
        if (await db.Users.AnyAsync(u => u.RoleId == id))
            return BadRequest("Bu rol kullanıcılar tarafından kullanıldığı için silinemez.");

        // Remove role permissions first
        var rolePermissions = await db.RolePermissions
            .Where(rp => rp.RoleId == id)
            .ToListAsync();
        
        db.RolePermissions.RemoveRange(rolePermissions);
        db.Roles.Remove(role);
        
        await db.SaveChangesAsync();

        return Ok("Rol başarıyla silindi.");
    }

    // GET: /api/admin/roles/permissions
    [HttpGet("permissions")]
    public async Task<IActionResult> GetPermissions()
    {
        var permissions = await db.Permissions
            .AsNoTracking()
            .GroupBy(p => p.Category)
            .Select(g => new 
            {
                Category = g.Key,
                Permissions = g.Select(p => new PermissionDTO
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    Category = p.Category
                }).ToList()
            })
            .ToListAsync();

        return Ok(permissions);
    }
}
