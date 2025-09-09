namespace ECommerce.Domain.Enums;

public enum SupportTicketStatus
{
    Open = 0,
    WaitingForAdmin = 1,
    WaitingForCustomer = 2,
    InProgress = 3,
    Resolved = 4,
    Closed = 5
}

public enum SupportTicketPriority
{
    Low = 0,
    Medium = 1,
    High = 2,
    Urgent = 3
}

public enum UserActivityType
{
    Login = 0,
    Logout = 1,
    ProductView = 2,
    ProductPurchase = 3,
    CartAdd = 4,
    CartRemove = 5,
    OrderCreate = 6,
    OrderCancel = 7,
    TicketCreate = 8,
    TicketReply = 9,
    ProfileUpdate = 10
}

public enum PromotionType
{
    Percentage = 0,
    FixedAmount = 1,
    FreeShipping = 2,
    BuyXGetY = 3
}

public enum DiscountMode 
{ 
    Percentage = 0, 
    FixedAmount = 1 
}

public enum PromotionStatus
{
    Draft = 0,
    Active = 1,
    Expired = 2,
    Disabled = 3
}
