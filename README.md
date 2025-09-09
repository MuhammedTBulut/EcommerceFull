# E-Commerce Platform Monorepo / E-Ticaret Platformu Monorepo

> English below / Türkçe açıklamalar üstte çift dilli yapı.

---
## 🇹🇷 Proje Genel Bakış
Modern, ölçeklenebilir ve güvenli bir e-ticaret platformu. Bu monorepo; **ASP.NET Core (.NET 8) API**, **Next.js 14 (App Router) müşteri arayüzü**, ve **React Admin tabanlı yönetim panelinden** oluşur. Amaç; performans, SEO, güvenlik ve geliştirilebilirlik odaklı uçtan uca bir altyapı sağlamaktır.

### Ana Modüller
- `ECommerce.API`: RESTful backend (Kimlik doğrulama, ürünler, siparişler, kampanyalar, yorumlar, sepet, istek listesi, site ayarları, yönetim uçları)
- `ecommerce-customer`: Next.js 14 + Tailwind CSS ile müşteri arayüzü (SSR, SEO, React Query)
- `ecommerce-admin`: React Admin ile yönetim paneli (CRUD, raporlar, aktiviteler)

### Öne Çıkan Özellikler
- Ürün listeleme, detay, kategoriler, arama
- Kampanyalar, banner & hero alanları
- Sepet, sipariş yönetimi, stok düşümü
- Ürün yorumları ve puanlama
- İstek listesi (wishlist)
- Kullanıcı hesap & sipariş geçmişi
- Destek talepleri (support tickets)
- Site ayarları (istatistikler, şirket bilgileri, güven unsurları)
- Yönetici rolleri & kullanıcı aktiviteleri (admin)
- Güvenlik başlıkları (CSP, HSTS, Permissions-Policy)
- SEO (Structured Data, Open Graph, dinamik meta)

### Teknoloji Yığını
| Katman | Teknolojiler |
|--------|--------------|
| Backend | .NET 8, EF Core, ASP.NET Core, JWT Auth |
| Frontend (Customer) | Next.js 14 App Router, React 18, Tailwind CSS, React Query, Zustand |
| Frontend (Admin) | React Admin, TypeScript |
| Veri | SQLite (dev) / kolayca PostgreSQL / SQL Server'a geçirilebilir |
| Diğer | Framer Motion, Lucide Icons, SWC, ESLint |

### Kurulum (Hızlı Başlangıç)
```bash
# 1. API çalıştır
cd ECommerce.API
# Gerekirse migration + seed (örnek): dotnet ef database update
DOTNET_ENVIRONMENT=Development dotnet run --urls http://localhost:5095

# 2. Müşteri arayüzü
cd ../ecommerce-customer
npm install
npm run dev  # http://localhost:3003

# 3. Admin panel
cd ../ecommerce-admin
npm install
npm start    # varsayılan port
```
`.env.local` (customer) örneği:
```
NEXT_PUBLIC_API_URL=http://localhost:5095
NEXT_PUBLIC_SITE_URL=http://localhost:3003
```

### Dizin Yapısı (Özet)
```
ECommerce.API/               -> Backend API
ECommerce.Application/       -> DTO, servis katmanı (genişletilebilir)
ECommerce.Domain/            -> Modeller, enumlar
ECommerce.Infrastructure/    -> EF Core context, migrations

Ecommerce.db                 -> Varsayılan SQLite veritabanı

ecommerce-customer/          -> Next.js storefront
  app/                       -> App Router sayfaları
  src/components/            -> UI bileşenleri
  src/lib/                   -> api.ts (birleşik istemci), hooks
  src/store/                 -> Zustand state

ecommerce-admin/             -> Yönetim paneli (React Admin)
```

### API Örnekleri
| Kaynak | Örnek Uç Nokta | Açıklama |
|--------|----------------|----------|
| Ürünler | `GET /api/products?page=1` | Sayfalı liste |
| Ürün | `GET /api/products/{id}` | Detay |
| Kategoriler | `GET /api/categories` | Liste |
| Sepet | `POST /api/Cart/add` | Ürün ekle (Auth) |
| Siparişler | `POST /api/orders` | Sipariş oluştur (Auth) |
| Yorumlar | `GET /api/ProductComments/{productId}` | Ürün yorumları |
| Kampanyalar | `GET /api/promotions` | Aktif promosyonlar |
| Site Ayarları | `GET /api/sitesettings/company-info` | Şirket bilgisi |

### Güvenlik
- HTTP security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy)
- JWT tabanlı kimlik doğrulama (yenileme token süreci genişletilebilir)
- Rol bazlı (Admin / User)
- Girdi doğrulama & stok kontrolü
- Yorum tekrarını engelleme mekanizması

### Yol Haritası (Kısa)
- [ ] Yorumlara rating ortalaması senkronizasyonu
- [ ] Gerçek zamanlı stok/sepette güncelleme (SignalR opsiyonel)
- [ ] Auth refresh & HttpOnly cookie geçişi
- [ ] Playwright E2E testleri
- [ ] Ek yapılandırılabilir kampanya kuralları

### Katkıda Bulunma
Fork -> Branch -> Commit (konvansiyonel mesaj) -> PR. Kod stili: Prettier + ESLint. Backend için `dotnet format` önerilir.

### Lisans
Bu proje varsayılan olarak kapalı kaynak kabul edilmiştir; lisans eklemek için `LICENSE` dosyası oluşturun (örn. MIT). Gereksinime göre güncelleyin.

---
## 🇬🇧 Project Overview
A modern, scalable, and secure e-commerce platform monorepo containing: **ASP.NET Core (.NET 8) API**, **Next.js 14 customer storefront**, and a **React Admin panel**. Focus areas: performance, SEO, security, developer experience.

### Core Modules
- `ECommerce.API`: REST backend (auth, products, orders, promotions, comments, cart, wishlist, site settings, admin endpoints)
- `ecommerce-customer`: Next.js 14 (App Router) storefront with SSR & SEO
- `ecommerce-admin`: React Admin based management interface

### Key Features
- Product listing, detail, categories, search
- Promotions, banners & hero sections
- Cart + order flow with stock decrement
- Product comments & rating
- Wishlist
- User account & order history
- Support tickets
- Site configuration (statistics, company info, trust factors)
- Admin roles & user activity
- Security headers (CSP, HSTS, Permissions-Policy)
- SEO (Structured Data, Open Graph, dynamic meta)

### Tech Stack
| Layer | Technologies |
|-------|-------------|
| Backend | .NET 8, EF Core, ASP.NET Core, JWT Auth |
| Frontend (Storefront) | Next.js 14, React 18, Tailwind CSS, React Query, Zustand |
| Frontend (Admin) | React Admin, TypeScript |
| Data | SQLite (dev) → easily swappable to PostgreSQL / SQL Server |
| Other | Framer Motion, Lucide Icons, SWC, ESLint |

### Quick Start
```bash
# 1. Run API
cd ECommerce.API
DOTNET_ENVIRONMENT=Development dotnet run --urls http://localhost:5095

# 2. Storefront
cd ../ecommerce-customer
npm install
npm run dev  # http://localhost:3003

# 3. Admin panel
cd ../ecommerce-admin
npm install
npm start
```
`.env.local` (storefront) example:
```
NEXT_PUBLIC_API_URL=http://localhost:5095
NEXT_PUBLIC_SITE_URL=http://localhost:3003
```

### Directory Layout (Summary)
```
ECommerce.API/               -> Backend API
ECommerce.Application/       -> DTOs & service layer (extensible)
ECommerce.Domain/            -> Domain models & enums
ECommerce.Infrastructure/    -> EF Core context & migrations

ecommerce-customer/          -> Next.js storefront
  app/                       -> App Router pages
  src/components/            -> UI components
  src/lib/                   -> api.ts (unified client), hooks
  src/store/                 -> Zustand state

ecommerce-admin/             -> React Admin panel
```

### API Samples
| Resource | Endpoint | Description |
|----------|----------|-------------|
| Products | `GET /api/products?page=1` | Paginated list |
| Product | `GET /api/products/{id}` | Detail |
| Categories | `GET /api/categories` | List |
| Cart | `POST /api/Cart/add` | Add item (Auth) |
| Orders | `POST /api/orders` | Create order (Auth) |
| Comments | `GET /api/ProductComments/{productId}` | Product comments |
| Promotions | `GET /api/promotions` | Active promotions |
| Site Settings | `GET /api/sitesettings/company-info` | Company info |

### Security
- Hardened HTTP security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy)
- JWT-based authentication (refresh flow can be added)
- Role-based (Admin / User)
- Input validation & stock checks
- Duplicate comment prevention

### Roadmap (Short)
- [ ] Aggregate rating sync
- [ ] Real-time stock/cart (SignalR optional)
- [ ] Auth refresh & HttpOnly cookie migration
- [ ] Playwright E2E test suite
- [ ] Advanced promotion rule engine

### Contributing
Fork → Branch → Commit (conventional) → PR. Use Prettier + ESLint. Backend: `dotnet format` recommended.

### License
Currently private. Add a `LICENSE` file (e.g., MIT) for open-source distribution as needed.

---
## İletişim / Contact
- Email: info@galaksimarket.com

---
Güncellenme Tarihi / Last Updated: 2025-09-04
