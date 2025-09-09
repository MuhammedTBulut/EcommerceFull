import { Metadata } from 'next'
import { ProductGrid } from '@/components/products/ProductGrid'
import { ProductFilters } from '@/components/products/ProductFilters'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Ürünler',
  description: 'Geniş ürün yelpazemizi keşfedin. Kaliteli ürünler, uygun fiyatlar ve hızlı teslimat.',
  keywords: ['ürünler', 'online alışveriş', 'e-ticaret', 'kaliteli ürünler'],
}

interface ProductsPageProps {
  searchParams: {
    category?: string
    search?: string
    sort?: string
    page?: string
    minPrice?: string
    maxPrice?: string
  }
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ürünler</h1>
          <p className="text-gray-600">
            Geniş ürün yelpazemizi keşfedin ve ihtiyacınız olan her şeyi bulun.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <ProductFilters searchParams={searchParams} />
          </aside>
          
          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid searchParams={searchParams} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
