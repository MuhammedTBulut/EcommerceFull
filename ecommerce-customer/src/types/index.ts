/** @type {import('next').NextConfig} */

// Global types for API responses
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

// Product types
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  categoryId: number;
  categoryName: string;
  imageUrl?: string;
  description?: string;
  stockQuantity?: number;
  rating?: number;
  reviewCount?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductDetail extends Product {
  description: string;
  stock: number;
  imageUrls: string[];
  specifications?: Record<string, string>;
  averageRating?: number;
  reviewCount?: number;
}

// Category types
export interface Category {
  id: number;
  name: string;
  imageUrl?: string;
  description?: string;
  productCount?: number;
}

// Hero Section types
export interface HeroSection {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
  backgroundImageUrl?: string;
  theme: 'light' | 'dark';
  isActive: boolean;
  displayOrder: number;
}

// User types
export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role?: string;
}

// Cart types
export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImage?: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Order types
export interface Order {
  id: number;
  userId: number;
  userName: string;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  subtotal: number;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  token: string;
}

// Search and Filter types
export interface SearchFilters {
  search?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'name' | 'price' | 'newest' | 'popular';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

// Comment types
export interface ProductComment {
  id: number;
  productId: number;
  userName: string;
  content: string;
  rating: number;
  createdAt: string;
}

// Support Ticket types
export interface SupportTicket {
  id: number;
  subject: string;
  description: string;
  status: 'Open' | 'InProgress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  category: string;
  createdAt: string;
  updatedAt: string;
  replyCount: number;
}

export interface SupportTicketReply {
  id: number;
  content: string;
  isFromCustomer: boolean;
  createdAt: string;
  userName?: string;
}

export interface SupportTicketDetail extends SupportTicket {
  replies: SupportTicketReply[];
}

export interface CreateSupportTicketData {
  subject: string;
  description: string;
  category: string;
  priority: string;
}

// Wishlist types
export interface WishlistItem {
  id: number;
  productId: number;
  product: Product;
  createdAt: string;
}

// File Upload types
export interface FileUploadResponse {
  url: string;
  fileName: string;
}

// Promotion types (backend uyumlu)
export interface Promotion {
  id: number;
  title: string;
  description: string;
  discountPercent: number;
  isActive: boolean;
  startDate: string;
  endDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PromotionListDTO {
  id: number;
  title: string;
  discountPercent: number;
  isActive: boolean;
  startDate: string;
  endDate: string;
}

export interface PromotionDetailDTO {
  id: number;
  title: string;
  description: string;
  discountPercent: number;
  isActive: boolean;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

// Site Settings types (backend API uyumlu)
export interface CompanyInfo {
  companyName: string;
  companyDescription?: string;
  phone?: string;
  email?: string;
  address?: string;
  workingHours?: string;
  website?: string;
}

export interface Statistics {
  happyCustomers: string;
  yearsExperience: string;
  deliveredProducts: string;
  customerSatisfaction: string;
}

export interface TrustValues {
  securityTitle: string;
  securityDescription: string;
  deliveryTitle: string;
  deliveryDescription: string;
  qualityTitle: string;
  qualityDescription: string;
}

export interface Services {
  support247Title: string;
  support247Description: string;
  corporateTitle: string;
  corporateDescription: string;
  consultingTitle: string;
  consultingDescription: string;
  technicalTitle: string;
  technicalDescription: string;
}

// Hero Section types (backend uyumlu)
export interface HeroSectionDTO {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
  theme: string;
  isActive: boolean;
  displayOrder: number;
  productId?: number;
  productName?: string;
  createdAt: string;
  updatedAt: string;
}

// Site Theme ve Branding types
export interface SiteTheme {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  logoUrl?: string;
  faviconUrl?: string;
  fontFamily?: string;
}

// Multi-tenant site configuration
export interface SiteConfig {
  companyInfo: CompanyInfo;
  statistics: Statistics;
  trustValues: TrustValues;
  services: Services;
  theme?: SiteTheme;
  siteId?: string;
  domain?: string;
}

// Generic pagination
export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_API_URL: string;
    }
  }
}
