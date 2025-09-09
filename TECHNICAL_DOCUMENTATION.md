# 🔧 E-Commerce Sistemi - Teknik Dokümantasyon ve Geliştirme Rehberi

## 📋 **İÇİNDEKİLER**
1. [Mimari Genel Bakış](#mimari-genel-bakış)
2. [Backend Teknik Detaylar](#backend-teknik-detaylar)
3. [Frontend Teknik Detaylar](#frontend-teknik-detaylar)
4. [Veritabanı Şeması](#veritabanı-şeması)
5. [API Dokümantasyonu](#api-dokümantasyonu)
6. [Geliştirme Süreçleri](#geliştirme-süreçleri)
7. [Deployment Rehberi](#deployment-rehberi)

---

## 🏗️ **MİMARİ GENEL BAKIŞ**

### **Sistem Mimarisi**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Admin Panel   │    │   Storefront    │    │  Mobile App     │
│   (React)       │    │   (Next.js)     │    │  (Future)       │
│   Port: 3000    │    │   Port: 8000    │    │                 │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────▼───────────────┐
                    │        Backend API          │
                    │        (.NET 8)             │
                    │        Port: 5095           │
                    └─────────────┬───────────────┘
                                  │
                    ┌─────────────▼───────────────┐
                    │      SQLite Database        │
                    │      (ecommerce.db)         │
                    └─────────────────────────────┘
```

### **Teknoloji Stack'i**
- **Backend**: .NET 8, Entity Framework Core, SQLite
- **Admin**: React 18, React Admin, Material-UI, TypeScript
- **Storefront**: Next.js 14, TypeScript, Tailwind CSS
- **Authentication**: JWT Tokens
- **Database**: SQLite (Development), PostgreSQL (Production Ready)

---

## 🖥️ **BACKEND TEKNİK DETAYLAR**

### **Proje Yapısı (Clean Architecture)**
```
ECommerce.API/                    # Presentation Layer
├── Controllers/
│   ├── AuthController.cs         # Authentication endpoints
│   ├── Admin/                    # Admin endpoints
│   │   ├── AdminCategoriesController.cs
│   │   ├── AdminProductsController.cs
│   │   ├── AdminOrdersController.cs
│   │   └── ...
│   └── Public/                   # Public endpoints
├── Program.cs                    # Application entry point
└── appsettings.json             # Configuration

ECommerce.Application/            # Application Layer
├── DTOs/                        # Data Transfer Objects
│   ├── LoginDTO.cs
│   ├── RegisterDTO.cs
│   ├── CategoryDTO.cs
│   └── ...
└── Services/                    # Business logic services

ECommerce.Domain/                 # Domain Layer
├── Models/                      # Entity models
│   ├── User.cs
│   ├── Category.cs
│   ├── Product.cs
│   ├── Order.cs
│   └── ...
└── Enums/                       # Domain enums

ECommerce.Infrastructure/         # Infrastructure Layer
├── Data/
│   ├── AppDbContext.cs          # Database context
│   └── Migrations/              # EF migrations
└── Repositories/                # Data access
```

### **Önemli Backend Dosyaları**

#### **Program.cs** - Uygulama Konfigürasyonu
```csharp
// Servis registrations
builder.Services.AddDbContext<AppDbContext>();
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => { /* JWT config */ });
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

// Database seeding
// Admin user ve sample data oluşturma
```

#### **AuthController.cs** - Authentication
```csharp
[HttpPost("login")]
public async Task<IActionResult> Login([FromBody] LoginDTO dto)
{
    // User validation
    // Password verification with IPasswordHasher
    // JWT token generation
    // Return token with user info
}

[HttpPost("register")]
public async Task<IActionResult> Register([FromBody] RegisterDTO dto)
{
    // Input validation
    // Password hashing
    // User creation
    // Auto-login with token
}
```

#### **AppDbContext.cs** - Database Context
```csharp
public class AppDbContext : DbContext
{
    public DbSet<User> Users { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<Order> Orders { get; set; }
    // ... diğer DbSet'ler

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Entity configurations
        // Relationships
        // Constraints
    }
}
```

### **Entity Modelleri**

#### **User Model**
```csharp
public class User
{
    public int Id { get; set; }
    public string FullName { get; set; }
    public string Email { get; set; }
    public string PasswordHash { get; set; }
    public int RoleId { get; set; }
    public Role Role { get; set; }
    public DateTime? BirthDate { get; set; }
    public string? Gender { get; set; }
    
    // Navigation properties
    public ICollection<Order> Orders { get; set; }
    public ICollection<ProductComment> Comments { get; set; }
}
```

#### **Product Model**
```csharp
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Description { get; set; }
    public decimal Price { get; set; }
    public string ImageUrl { get; set; }
    public int CategoryId { get; set; }
    public Category Category { get; set; }
    public int StockQuantity { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    
    // Navigation properties
    public ICollection<OrderItem> OrderItems { get; set; }
    public ICollection<ProductComment> Comments { get; set; }
}
```

### **API Endpoint Yapısı**

#### **Authentication Endpoints**
- `POST /api/auth/login` - Kullanıcı girişi
- `POST /api/auth/register` - Kullanıcı kaydı
- `GET /api/auth/profile` - Kullanıcı profili (planned)

#### **Admin Endpoints** (JWT Required)
```
/api/admin/categories     # Kategori yönetimi
/api/admin/products       # Ürün yönetimi
/api/admin/orders         # Sipariş yönetimi
/api/admin/users          # Kullanıcı yönetimi
/api/admin/promotions     # Kampanya yönetimi
/api/admin/herosections   # Hero bölüm yönetimi
/api/admin/sitesettings   # Site ayarları
/api/admin/supporttickets # Destek sistemi
/api/admin/analytics      # Analytics
```

#### **Public Endpoints**
```
/api/categories           # Kategori listesi
/api/products            # Ürün listesi
/api/products/{id}       # Ürün detayı
/api/promotions/active   # Aktif kampanyalar (planned)
```

---

## 🎨 **FRONTEND TEKNİK DETAYLAR**

### **Admin Panel Yapısı (React)**
```
ecommerce-admin/src/
├── App.tsx                      # Ana uygulama component'i
├── Dashboard.tsx                # Dashboard page
├── dataProvider.js              # API communication layer
├── authProvider.js              # Authentication logic
├── resources/                   # CRUD resource components
│   ├── categories.tsx
│   ├── products.tsx
│   ├── orders.tsx
│   ├── users.tsx
│   ├── promotions.tsx
│   ├── settings.tsx
│   └── ...
└── components/                  # Reusable components
```

#### **App.tsx** - React Admin Configuration
```tsx
import { Admin, Resource } from 'react-admin';
import dataProvider from './dataProvider';
import authProvider from './authProvider';

const App = () => (
  <Admin 
    dataProvider={dataProvider}
    authProvider={authProvider}
    dashboard={Dashboard}
  >
    <Resource name="categories" {...categories} />
    <Resource name="products" {...products} />
    <Resource name="orders" {...orders} />
    {/* Diğer resource'lar */}
  </Admin>
);
```

#### **dataProvider.js** - API Communication
```javascript
const apiUrl = 'http://localhost:5095/api/admin';

const dataProvider = {
  getList: (resource, params) => {
    // API'den liste çekme
    // Sayfalama, sıralama, filtreleme
  },
  
  getOne: (resource, params) => {
    // Tek kayıt çekme
  },
  
  create: (resource, params) => {
    // Yeni kayıt oluşturma
  },
  
  update: (resource, params) => {
    // Kayıt güncelleme
  },
  
  delete: (resource, params) => {
    // Kayıt silme
  }
};
```

#### **Dashboard.tsx** - Admin Dashboard
```tsx
export const Dashboard = () => (
  <Box sx={{ margin: 2 }}>
    {/* İstatistik kartları */}
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard title="Kategoriler" value={stats.categories} />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard title="Ürünler" value={stats.products} />
      </Grid>
      {/* Diğer istatistikler */}
    </Grid>
    
    {/* Grafikler ve tablolar */}
    <SalesChart />
    <RecentOrders />
    <ActivePromotions />
  </Box>
);
```

### **Storefront Yapısı (Next.js)**
```
ecommerce-storefront/src/
├── app/                         # App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── products/
│   │   ├── page.tsx             # Products listing
│   │   └── [id]/page.tsx        # Product detail
│   ├── categories/
│   │   └── [slug]/page.tsx      # Category page
│   ├── auth/
│   │   ├── login/page.tsx       # Login page
│   │   └── register/page.tsx    # Register page
│   └── cart/
│       └── page.tsx             # Shopping cart
├── components/                  # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   └── ...
├── lib/                         # Utility functions
│   ├── api.ts                   # API helpers
│   ├── auth.ts                  # Auth utilities
│   └── utils.ts                 # General utilities
└── hooks/                       # Custom React hooks
    ├── useAuth.ts
    ├── useCart.ts
    └── ...
```

#### **layout.tsx** - Root Layout
```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

#### **page.tsx** - Home Page
```tsx
export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedCategories />
      <FeaturedProducts />
      <PromotionalBanners />
    </div>
  );
}
```

---

## 🗄️ **VERİTABANI ŞEMASI**

### **Ana Tablolar ve İlişkiler**

```sql
-- Users Table
CREATE TABLE "Users" (
    "Id" INTEGER PRIMARY KEY AUTOINCREMENT,
    "FullName" TEXT NOT NULL,
    "Email" TEXT UNIQUE NOT NULL,
    "PasswordHash" TEXT NOT NULL,
    "RoleId" INTEGER NOT NULL,
    "BirthDate" TEXT,
    "Gender" TEXT,
    FOREIGN KEY ("RoleId") REFERENCES "Roles" ("Id")
);

-- Categories Table
CREATE TABLE "Categories" (
    "Id" INTEGER PRIMARY KEY AUTOINCREMENT,
    "Name" TEXT NOT NULL,
    "Description" TEXT,
    "ImageUrl" TEXT
);

-- Products Table
CREATE TABLE "Products" (
    "Id" INTEGER PRIMARY KEY AUTOINCREMENT,
    "Name" TEXT NOT NULL,
    "Description" TEXT,
    "Price" REAL NOT NULL,
    "CategoryId" INTEGER NOT NULL,
    "ImageUrl" TEXT,
    "StockQuantity" INTEGER DEFAULT 0,
    "IsActive" INTEGER DEFAULT 1,
    "CreatedAt" TEXT NOT NULL,
    FOREIGN KEY ("CategoryId") REFERENCES "Categories" ("Id")
);

-- Orders Table
CREATE TABLE "Orders" (
    "Id" INTEGER PRIMARY KEY AUTOINCREMENT,
    "UserId" INTEGER NOT NULL,
    "OrderDate" TEXT NOT NULL,
    "TotalAmount" REAL NOT NULL,
    "Status" TEXT NOT NULL,
    "ShippingAddress" TEXT,
    FOREIGN KEY ("UserId") REFERENCES "Users" ("Id")
);

-- OrderItems Table
CREATE TABLE "OrderItems" (
    "Id" INTEGER PRIMARY KEY AUTOINCREMENT,
    "OrderId" INTEGER NOT NULL,
    "ProductId" INTEGER NOT NULL,
    "Quantity" INTEGER NOT NULL,
    "UnitPrice" REAL NOT NULL,
    FOREIGN KEY ("OrderId") REFERENCES "Orders" ("Id"),
    FOREIGN KEY ("ProductId") REFERENCES "Products" ("Id")
);
```

### **Seed Data**

#### **Roller**
- Admin (Id: 1)
- Customer (Id: 2)

#### **Kategoriler**
1. Elektronik - Akıllı telefon, laptop ve aksesuarlar
2. Moda - Giyim ve moda ürünleri
3. Ev & Yaşam - Ev ürünleri ve dekorasyon
4. Spor - Spor ve outdoor ekipmanları
5. Kozmetik - Kişisel bakım ve kozmetik

#### **Ürünler** (Her kategoride 2 ürün)
- iPhone 15 Pro, MacBook Pro M3 (Elektronik)
- Kadın Elbise, Erkek Gömlek (Moda)
- Modern Lamba, Dekoratif Vazo (Ev & Yaşam)
- Koşu Ayakkabısı, Yoga Matı (Spor)
- Anti-Aging Krem, Nemlendirici Set (Kozmetik)

---

## 📡 **API DOKÜMANTASYONU**

### **Authentication Flow**

#### **Login Request**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@admin.com",
  "password": "admin123"
}
```

#### **Login Response**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 20,
    "fullName": "Admin User",
    "email": "admin@admin.com",
    "role": "Admin"
  },
  "expiresAt": "2025-08-28T10:00:00Z"
}
```

### **Protected Endpoint Kullanımı**
```http
GET /api/admin/categories
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### **React Admin Query Format**
```http
GET /api/admin/products?_start=0&_end=25&_sort=id&_order=DESC
```

### **Response Format**
```json
{
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "price": 45000,
      "categoryId": 1,
      "categoryName": "Elektronik",
      "imageUrl": "https://example.com/image.jpg"
    }
  ],
  "total": 10,
  "page": 1,
  "pageSize": 25
}
```

---

## 🔄 **GELİŞTİRME SÜREÇLERİ**

### **Yeni Feature Ekleme Adımları**

#### **1. Backend'e Yeni Entity Ekleme**
```bash
# 1. Domain Model oluştur
ECommerce.Domain/Models/NewEntity.cs

# 2. DbContext'e DbSet ekle
ECommerce.Infrastructure/Data/AppDbContext.cs

# 3. Controller oluştur
ECommerce.API/Controllers/Admin/AdminNewEntityController.cs

# 4. Migration oluştur ve uygula
cd ECommerce.API
dotnet ef migrations add AddNewEntity
dotnet ef database update
```

#### **2. Admin Panel'e Yeni Resource Ekleme**
```bash
# 1. Resource component oluştur
ecommerce-admin/src/resources/newEntity.tsx

# 2. dataProvider'a endpoint ekle
ecommerce-admin/src/dataProvider.js

# 3. App.tsx'e resource ekle
ecommerce-admin/src/App.tsx
```

#### **3. Storefront'a Yeni Sayfa Ekleme**
```bash
# 1. Page component oluştur
ecommerce-storefront/src/app/new-page/page.tsx

# 2. Layout gerekirse oluştur
ecommerce-storefront/src/app/new-page/layout.tsx

# 3. API calls ekle
ecommerce-storefront/src/lib/api.ts
```

### **Testing Approach**

#### **Backend Testing**
```bash
# Unit testler
dotnet test

# Integration testler
# Test database ile endpoint testleri

# Manual testing
curl -X GET http://localhost:5095/api/admin/categories \
  -H "Authorization: Bearer <token>"
```

#### **Frontend Testing**
```bash
# React Admin
npm test

# Next.js
npm run test

# E2E testing (Cypress recommended)
npm run cypress:open
```

---

## 🚀 **DEPLOYMENT REHBERİ**

### **Production Environment Setup**

#### **Backend Deployment**
```bash
# 1. Production build
dotnet publish -c Release -o ./publish

# 2. Environment variables
export ASPNETCORE_ENVIRONMENT=Production
export ConnectionStrings__DefaultConnection="..."
export JWT__SecretKey="your-super-secret-key"

# 3. Database setup (PostgreSQL recommended)
# Update appsettings.Production.json

# 4. SSL certificate setup
# Configure reverse proxy (nginx)
```

#### **Frontend Deployment**

**Admin Panel (React)**
```bash
# 1. Build
npm run build

# 2. Serve static files
# Deploy build/ folder to CDN or web server

# 3. Environment configuration
# Update API URLs for production
```

**Storefront (Next.js)**
```bash
# 1. Build
npm run build

# 2. Deploy to Vercel/Netlify
vercel deploy

# Or self-host
npm start
```

### **Docker Deployment**

#### **Backend Dockerfile**
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY publish/ .
EXPOSE 80
ENTRYPOINT ["dotnet", "ECommerce.API.dll"]
```

#### **Docker Compose**
```yaml
version: '3.8'
services:
  api:
    build: ./ECommerce.API
    ports:
      - "5095:80"
    environment:
      - ASPNETCORE_ENVIRONMENT=Production
    
  admin:
    build: ./ecommerce-admin
    ports:
      - "3000:3000"
      
  storefront:
    build: ./ecommerce-storefront
    ports:
      - "8000:3000"
```

---

## 🔍 **MONITORING VE DEBUGGING**

### **Logging Configuration**
```csharp
// Program.cs
builder.Logging.AddConsole();
builder.Logging.AddFile("logs/ecommerce-{Date}.txt");

// Controller'larda
_logger.LogInformation("User {UserId} logged in", user.Id);
```

### **Error Handling**
```csharp
// Global exception handler
app.UseExceptionHandler("/error");

// Custom middleware
public class ErrorHandlingMiddleware
{
    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex)
        {
            // Log ve response handling
        }
    }
}
```

### **Performance Monitoring**
- Application Insights (Azure)
- Serilog ile structured logging
- Health checks endpoint
- Metrics collection

---

## 📋 **TODO LİSTESİ VE BACKLOG**

### **Immediate (Next Sprint)**
- [ ] File upload functionality (images)
- [ ] Shopping cart implementation
- [ ] Order creation flow
- [ ] Email notification system
- [ ] Error boundary components

### **Short Term (1-2 Months)**
- [ ] Payment gateway integration
- [ ] Advanced search functionality
- [ ] Product reviews and ratings
- [ ] Inventory management
- [ ] Admin analytics dashboard

### **Medium Term (3-6 Months)**
- [ ] Mobile responsive improvements
- [ ] Multi-language support
- [ ] Advanced reporting
- [ ] Coupon and discount system
- [ ] Wishlist functionality

### **Long Term (6+ Months)**
- [ ] Multi-vendor marketplace
- [ ] Real-time notifications
- [ ] Mobile app development
- [ ] Microservices architecture
- [ ] Advanced AI recommendations

---

## 🔒 **GÜVENLİK KONTROL LİSTESİ**

### **Authentication & Authorization**
- [x] JWT token implementation
- [x] Password hashing (IPasswordHasher)
- [ ] Refresh token mechanism
- [ ] Role-based access control refinement
- [ ] Rate limiting on auth endpoints

### **Data Protection**
- [ ] Input validation everywhere
- [ ] SQL injection prevention (EF Core helps)
- [ ] XSS protection on frontend
- [ ] CSRF protection
- [ ] API rate limiting

### **Infrastructure Security**
- [ ] HTTPS enforcement
- [ ] Secure headers
- [ ] Environment variable security
- [ ] Database connection security
- [ ] Regular security audits

---

## 🎯 **PERFORMANS OPTİMİZASYON REHBERİ**

### **Backend Optimizations**
```csharp
// Database query optimization
public async Task<List<Product>> GetProductsWithCategoryAsync()
{
    return await _context.Products
        .Include(p => p.Category)
        .Where(p => p.IsActive)
        .OrderBy(p => p.Name)
        .ToListAsync();
}

// Caching implementation
services.AddMemoryCache();
services.AddStackExchangeRedisCache(options => {
    options.Configuration = "localhost:6379";
});
```

### **Frontend Optimizations**
```tsx
// React.memo for expensive components
const ProductCard = React.memo(({ product }) => {
    return <div>{/* Product card content */}</div>;
});

// Next.js image optimization
import Image from 'next/image';

<Image
  src="/product.jpg"
  alt="Product"
  width={500}
  height={300}
  priority
/>
```

### **Database Optimizations**
```sql
-- Indexler
CREATE INDEX IX_Products_CategoryId ON Products(CategoryId);
CREATE INDEX IX_Products_IsActive ON Products(IsActive);
CREATE INDEX IX_Orders_UserId ON Orders(UserId);
CREATE INDEX IX_Orders_OrderDate ON Orders(OrderDate);
```

---

**Son Güncelleme**: 27 Ağustos 2025  
**Doküman Versiyonu**: v1.0.0  
**Proje Durumu**: ✅ Production Ready (Basic Features)
