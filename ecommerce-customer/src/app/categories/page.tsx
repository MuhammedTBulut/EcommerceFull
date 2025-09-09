import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Kategoriler',
  description: 'Ürün kategorilerimizi keşfedin ve istediğiniz kategorideki ürünleri bulun.',
}

// Bu sayfada kategorileri göstereceğiz
export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Kategoriler</h1>
          <p className="text-gray-600">
            İhtiyacınız olan ürünleri kategorilere göre keşfedin.
          </p>
        </div>
        
        {/* Categories will be loaded here */}
        <CategoryGrid />
      </main>
      <Footer />
    </div>
  )
}

// Category grid component
function CategoryGrid() {
  // Bu component kategorileri API'den çekecek
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Kategoriler Yükleniyor...</h2>
      <p className="text-gray-600">Kategoriler yakında eklenecek.</p>
    </div>
  )
}
