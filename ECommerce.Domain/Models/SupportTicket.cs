using ECommerce.Domain.Enums;

namespace ECommerce.Domain.Models;

public class SupportTicket
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Subject { get; set; } = null!;
    public string Description { get; set; } = null!;
    public SupportTicketStatus Status { get; set; } = SupportTicketStatus.Open;
    public SupportTicketPriority Priority { get; set; } = SupportTicketPriority.Medium;
    public string Category { get; set; } = null!;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public User User { get; set; } = null!;
    public ICollection<SupportTicketReply> SupportTicketReplies { get; set; } = new List<SupportTicketReply>();
}

public class SupportTicketReply
{
    public int Id { get; set; }
    public int SupportTicketId { get; set; }
    public int TicketId { get; set; } // Alias for SupportTicketId
    public int UserId { get; set; }
    public string Message { get; set; } = null!;
    public bool IsAdminReply { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public SupportTicket SupportTicket { get; set; } = null!;
    public User User { get; set; } = null!;
}