# Modern E-Commerce Customer Frontend

A modern, high-performance, and SEO-optimized customer-facing e-commerce website built with Next.js 14, TypeScript, and Tailwind CSS. **Fully integrated with admin panel settings for multi-tenant, scalable deployment.**

## 🎯 Admin Integration & Multi-Tenancy

This customer website is **100% admin-driven** and **multi-tenant ready**:

### Dynamic Content Management
- **Company Information**: Logo, name, contact details dynamically loaded from admin panel
- **Hero Banners**: Fully configurable hero sections managed through admin interface
- **Site Statistics**: Customer count, years of experience, delivery stats from admin settings
- **Trust Values**: Security, delivery, and quality messaging configurable via admin
- **Service Descriptions**: Support, corporate, consulting services managed centrally
- **Promotions**: Real-time campaign display from admin-managed promotions
- **All Content**: No hardcoded content - everything comes from backend API

### Multi-Company Usage
- **Scalable Design**: Same codebase can serve multiple companies
- **Brand Customization**: Company name, colors, contact info all dynamic
- **Isolated Data**: Each company's settings loaded independently
- **Domain Flexibility**: Can be deployed for different companies/domains

### Real-time Admin Updates
- **Instant Updates**: Changes in admin panel reflect immediately on customer site
- **Cache Management**: Smart caching with React Query for performance
- **Fallback Handling**: Graceful degradation if admin data unavailable
- **Loading States**: Professional loading experiences during data fetch

## 🚀 Features

### Core Features
- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Product Catalog**: Browse products by category with advanced filtering
- **Search Functionality**: Powerful product search with autocomplete
- **Shopping Cart**: Add/remove items with persistent state
- **Product Details**: Detailed product pages with image galleries
- **Mobile Responsive**: Optimized for all device sizes

### Technical Features
- **Next.js 14**: App Router, Server Components, and Static Generation
- **TypeScript**: Full type safety throughout the application
- **SEO Optimized**: Meta tags, structured data, and performance optimization
- **State Management**: Zustand for cart and UI state
- **API Integration**: React Query for efficient data fetching
- **Animations**: Framer Motion for smooth user interactions
- **Styling**: Tailwind CSS with custom design system

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + PostCSS
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query (React Query v5)
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom components with Tailwind
- **Toast Notifications**: React Hot Toast
- **Image Optimization**: Next.js Image component
- **SEO**: Next SEO

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Homepage
│   ├── providers.tsx      # React Query provider
│   ├── globals.css        # Global styles
│   ├── cart/
│   │   └── page.tsx       # Shopping cart page
│   ├── products/
│   │   ├── page.tsx       # Products listing page
│   │   └── [id]/
│   │       └── page.tsx   # Product detail page
│   └── search/
│       └── page.tsx       # Search results page
├── components/
│   ├── Header.tsx         # Main navigation header
│   ├── Footer.tsx         # Site footer
│   ├── cart/
│   │   └── ShoppingCartView.tsx
│   ├── home/              # Homepage sections
│   │   ├── HeroSection.tsx
│   │   ├── CategoryShowcase.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── PromotionsSection.tsx
│   │   ├── WhyChooseUs.tsx
│   │   └── Newsletter.tsx
│   ├── products/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductFilters.tsx
│   │   └── ProductDetailView.tsx
│   ├── search/
│   │   └── SearchResults.tsx
│   └── ui/               # Reusable UI components
│       ├── LoadingSpinner.tsx
│       └── Pagination.tsx
├── lib/
│   ├── api.ts            # API client configuration
│   └── utils.ts          # Utility functions
├── store/
│   └── index.ts          # Zustand stores (cart, auth, UI)
└── types/
    └── index.ts          # TypeScript type definitions
```

## 🎨 Design System

### Colors
- **Primary**: Emerald (emerald-600)
- **Secondary**: Gray scale
- **Accent**: Red for promotions
- **Success**: Green
- **Warning**: Orange
- **Error**: Red

### Typography
- **Primary Font**: Inter (sans-serif)
- **Secondary Font**: Poppins (headings)

### Components
- Consistent spacing using Tailwind's spacing scale
- Rounded corners (8px, 12px, 16px)
- Subtle shadows and borders
- Smooth hover transitions (300ms)

## 📱 Pages

### Homepage (`/`)
- Hero section with call-to-action
- Category showcase
- Featured products grid
- Promotions section
- Why choose us section
- Newsletter signup

### Products (`/products`)
- Product grid with pagination
- Category filtering
- Price range filtering
- Sort options (name, price, newest, popular)
- Search integration

### Product Detail (`/products/[id]`)
- Product image gallery
- Detailed product information
- Add to cart functionality
- Related products
- Customer reviews section

### Shopping Cart (`/cart`)
- Cart items management
- Quantity adjustment
- Order summary
- Checkout integration
- Security features display

### Search (`/search`)
- Search results with relevance sorting
- Filter options
- Popular searches
- Empty state handling

## 🔧 API Integration

The frontend is designed to integrate with the existing .NET Core backend API:

- **Products**: `/api/products` - Get products with filtering and pagination
- **Categories**: `/api/categories` - Get product categories
- **Hero**: `/api/hero` - Get hero section content
- **Promotions**: `/api/promotions` - Get promotional content

## 🎯 Performance Optimizations

- **Image Optimization**: Next.js Image component with WebP/AVIF support
- **Code Splitting**: Automatic code splitting with Next.js
- **Lazy Loading**: Components and images load on demand
- **Caching**: React Query caching for API responses
- **Bundle Optimization**: Tree shaking and minification

## 📊 SEO Features

- **Meta Tags**: Dynamic meta tags for each page
- **Open Graph**: Social media sharing optimization
- **Structured Data**: JSON-LD for rich snippets
- **Sitemap**: Automatic sitemap generation
- **Performance**: Core Web Vitals optimization

## 🚀 Getting Started

## 🌟 Quick Start

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm
- Backend API running on http://localhost:5095

### Installation

1. Clone and install dependencies:
```bash
cd ecommerce-customer
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your API URL
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:3001 in your browser

### Admin Panel Integration

Make sure your backend API and admin panel are running:
- Backend API: http://localhost:5095
- Admin Panel: http://localhost:3000 (for content management)

All site content will be dynamically loaded from these services.

### Multi-Tenant Deployment

#### Single Codebase, Multiple Companies

This project is designed for **white-label deployment**:

1. **Company A**: `companya.com` → Same codebase, Company A's admin data
2. **Company B**: `companyb.com` → Same codebase, Company B's admin data  
3. **Company C**: `companyc.com` → Same codebase, Company C's admin data

#### Environment-Based Configuration

```bash
# .env.local for Company A
NEXT_PUBLIC_API_URL=https://api-companya.com
NEXT_PUBLIC_SITE_ID=company_a

# .env.local for Company B  
NEXT_PUBLIC_API_URL=https://api-companyb.com
NEXT_PUBLIC_SITE_ID=company_b
```

#### Customization Per Company

Each company can customize via their admin panel:
- ✅ **Branding**: Logo, company name, colors
- ✅ **Content**: Hero banners, product descriptions
- ✅ **Contact**: Phone, email, address, working hours
- ✅ **Services**: Support descriptions, policies
- ✅ **Promotions**: Active campaigns and offers
- ✅ **Statistics**: Customer count, experience years

## 📱 Features Overview

## 🔧 API Integration

The frontend is designed to integrate with the existing .NET Core backend API:

- **Products**: `/api/products` - Get products with filtering and pagination
- **Categories**: `/api/categories` - Get product categories
- **Hero**: `/api/hero` - Get hero section content
- **Promotions**: `/api/promotions` - Get promotional content

## 🎯 Performance Optimizations

- **Image Optimization**: Next.js Image component with WebP/AVIF support
- **Code Splitting**: Automatic code splitting with Next.js
- **Lazy Loading**: Components and images load on demand
- **Caching**: React Query caching for API responses
- **Bundle Optimization**: Tree shaking and minification

## 📊 SEO Features

- **Meta Tags**: Dynamic meta tags for each page
- **Open Graph**: Social media sharing optimization
- **Structured Data**: JSON-LD for rich snippets
- **Sitemap**: Automatic sitemap generation
- **Performance**: Core Web Vitals optimization

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5095/api
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

### Available Scripts

- `npm run dev` - Start development server on port 3001
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🔄 State Management

### Cart Store (Zustand)
```typescript
interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  getItemCount: () => number
  getTotal: () => number
}
```

### UI Store (Zustand)
```typescript
interface UIStore {
  isMobileMenuOpen: boolean
  isSearchOpen: boolean
  searchQuery: string
  toggleMobileMenu: () => void
  toggleSearch: () => void
  setSearchQuery: (query: string) => void
}
```

## 🎨 Styling Guidelines

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Touch-friendly interactive elements

### Animation Guidelines
- Subtle entrance animations (fade + slide)
- Hover effects on interactive elements
- Loading states with spinners
- Smooth transitions (300ms duration)

## 🧪 Testing Strategy

### Component Testing
- Unit tests for utility functions
- Component testing with React Testing Library
- Integration tests for API interactions

### E2E Testing
- Critical user flows (browse → add to cart → checkout)
- Cross-browser compatibility testing
- Mobile device testing

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Connect to Vercel
vercel

# Deploy
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📈 Performance Metrics

Target Core Web Vitals:
- **FCP (First Contentful Paint)**: < 1.8s
- **LCP (Largest Contentful Paint)**: < 2.5s
- **CLS (Cumulative Layout Shift)**: < 0.1
- **FID (First Input Delay)**: < 100ms

## 🔐 Security Features

- **CSP Headers**: Content Security Policy implementation
- **XSS Protection**: Built-in Next.js protections
- **CSRF Protection**: Token-based protection for forms
- **Input Validation**: Client and server-side validation
- **Secure Headers**: Security headers middleware

## 🌍 Internationalization

Ready for internationalization with:
- Turkish language support (primary)
- Localized number and currency formatting
- RTL layout support preparation
- Multi-language routing structure

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run type checking and linting
6. Submit a pull request

## 📄 License

This project is part of a larger e-commerce solution and follows the same licensing terms.

---

**Built with ❤️ using modern web technologies for optimal performance and user experience.**
