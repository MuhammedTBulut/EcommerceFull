using ECommerce.Domain.Enums;

namespace ECommerce.Application.DTOs;

// Support Ticket DTOs
public class SupportTicketDTO
{
    public int Id { get; set; }
    public string Subject { get; set; } = null!;
    public string Description { get; set; } = null!;
    public SupportTicketStatus Status { get; set; }
    public SupportTicketPriority Priority { get; set; }
    public string Category { get; set; } = null!;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public int ReplyCount { get; set; }
}

public class AdminSupportTicketDTO : SupportTicketDTO
{
    public int UserId { get; set; }
    public string UserName { get; set; } = null!;
    public string UserEmail { get; set; } = null!;
    public string CustomerName { get; set; } = null!;
    public string CustomerEmail { get; set; } = null!;
    public DateTime? LastReplyAt { get; set; }
}

public class AdminSupportTicketDetailDTO : AdminSupportTicketDTO
{
    public List<SupportTicketReplyDTO> Replies { get; set; } = new();
}

public class SupportTicketDetailDTO : SupportTicketDTO
{
    public string CustomerName { get; set; } = null!;
    public string? CustomerEmail { get; set; }
    public List<SupportTicketReplyDTO> Replies { get; set; } = new();
}

public class SupportTicketReplyDTO
{
    public int Id { get; set; }
    public string Message { get; set; } = null!;
    public bool IsAdminReply { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = null!;
    public string AuthorName { get; set; } = null!;
    public DateTime CreatedAt { get; set; }
}

public class UpdateTicketStatusRequest
{
    public SupportTicketStatus Status { get; set; }
}

public class UpdateTicketPriorityRequest
{
    public SupportTicketPriority Priority { get; set; }
}

public class AddAdminReplyRequest
{
    public string Message { get; set; } = null!;
    public SupportTicketStatus? NewStatus { get; set; }
}

public class BulkUpdateTicketsRequest
{
    public List<int> TicketIds { get; set; } = new();
    public SupportTicketStatus? Status { get; set; }
    public SupportTicketPriority? Priority { get; set; }
}

public class SupportTicketStatisticsDTO
{
    public int TotalTickets { get; set; }
    public int OpenTickets { get; set; }
    public int InProgressTickets { get; set; }
    public int ResolvedTickets { get; set; }
    public int ClosedTickets { get; set; }
    public int HighPriorityTickets { get; set; }
    public double AverageResponseTimeHours { get; set; }
}

// Role Management DTOs
public class RoleDTO
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public List<PermissionDTO> Permissions { get; set; } = new();
}

public class PermissionDTO
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public string Category { get; set; } = null!;
}

public class CreateRoleDTO
{
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public List<int>? PermissionIds { get; set; }
}

public class UpdateRoleDTO
{
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public List<int>? PermissionIds { get; set; }
}

// User Activity DTOs
public class UserActivityDTO
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = null!;
    public UserActivityType ActivityType { get; set; }
    public string Description { get; set; } = null!;
    public string? IPAddress { get; set; }
    public string? UserAgent { get; set; }
    public DateTime CreatedAt { get; set; }
    public string? Metadata { get; set; }
}

public class CreateUserActivityDTO
{
    public int UserId { get; set; }
    public UserActivityType ActivityType { get; set; }
    public string Description { get; set; } = null!;
    public string? IPAddress { get; set; }
    public string? UserAgent { get; set; }
    public Dictionary<string, object>? Metadata { get; set; }
}

// Promotion DTOs
public class PromotionDTO
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public string Code { get; set; } = null!;
    public PromotionType Type { get; set; }
    public decimal Value { get; set; }
    public decimal? MinimumOrderAmount { get; set; }
    public int? MaxUsageCount { get; set; }
    public int UsedCount { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public PromotionStatus Status { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class CreatePromotionDTO
{
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public string Code { get; set; } = null!;
    public PromotionType Type { get; set; }
    public decimal Value { get; set; }
    public decimal? MinimumOrderAmount { get; set; }
    public int? MaxUsageCount { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public bool IsActive { get; set; } = true;
}

public class UpdatePromotionDTO
{
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public PromotionType Type { get; set; }
    public decimal Value { get; set; }
    public decimal? MinimumOrderAmount { get; set; }
    public int? MaxUsageCount { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public bool IsActive { get; set; }
}

public class PromotionStatsDTO
{
    public int TotalPromotions { get; set; }
    public int ActivePromotions { get; set; }
    public int ExpiredPromotions { get; set; }
    public decimal TotalDiscount { get; set; }
    public int TotalUsage { get; set; }
}

public class CreateSupportTicketDTO
{
    public string Subject { get; set; } = null!;
    public string Description { get; set; } = null!;
    public SupportTicketPriority Priority { get; set; } = SupportTicketPriority.Medium;
    public string Category { get; set; } = null!;
}

public class CreateSupportTicketReplyDTO
{
    public string Message { get; set; } = null!;
}

public class AdminSupportTicketReplyDTO
{
    public string Message { get; set; } = null!;
    public bool CloseTicket { get; set; } = false;
}

public class UpdateTicketStatusDTO
{
    public SupportTicketStatus Status { get; set; }
    public SupportTicketPriority Priority { get; set; }
}