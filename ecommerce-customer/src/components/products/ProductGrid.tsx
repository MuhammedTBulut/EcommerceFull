'use client'

import { useState, useEffect } from 'react'
import { useProducts } from '@/lib/hooks'
import { Product } from '@/lib/api'
import { ProductCard } from './ProductCard'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { Pagination } from '@/components/ui/Pagination'

interface ProductGridProps {
  searchParams: {
    category?: string
    search?: string
    sort?: string
    page?: string
    minPrice?: string
    maxPrice?: string
  }
}

export function ProductGrid({ searchParams }: ProductGridProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 12

  // Prepare parameters for the API call
  const params = {
    categoryId: searchParams.category ? parseInt(searchParams.category) : undefined,
    search: searchParams.search,
    minPrice: searchParams.minPrice ? parseFloat(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? parseFloat(searchParams.maxPrice) : undefined,
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
    sortBy: searchParams.sort?.includes('-') ? searchParams.sort.split('-')[0] : searchParams.sort,
    sortOrder: searchParams.sort?.includes('-desc') ? 'desc' : 'asc'
  }

  const { data, isLoading, error } = useProducts(params)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchParams])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Ürünler yüklenirken bir hata oluştu.</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Tekrar Dene
        </button>
      </div>
    )
  }

  const products = data?.products || []
  const totalPages = Math.ceil((data?.total || 0) / pageSize)

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">Arama kriterlerinize uygun ürün bulunamadı.</p>
        <button 
          onClick={() => window.location.href = '/products'}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Tüm Ürünleri Görüntüle
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Sort and Results Info */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          {data?.total} ürün bulundu
        </p>
        <select 
          className="border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          value={searchParams.sort || ''}
          onChange={(e) => {
            const url = new URL(window.location.href)
            if (e.target.value) {
              url.searchParams.set('sort', e.target.value)
            } else {
              url.searchParams.delete('sort')
            }
            window.location.href = url.toString()
          }}
        >
          <option value="">Sırala</option>
          <option value="name">İsme Göre</option>
          <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
          <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
          <option value="newest">En Yeni</option>
          <option value="popular">En Popüler</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  )
}
