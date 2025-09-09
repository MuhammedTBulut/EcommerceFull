'use client'

import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, Filter, X } from 'lucide-react'
import api from '@/lib/api'
import { Product } from '@/types'
import { ProductCard } from '@/components/products/ProductCard'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { Pagination } from '@/components/ui/Pagination'
import { motion } from 'framer-motion'

interface SearchResultsProps {
  searchParams: {
    q?: string
    category?: string
    sort?: string
    page?: string
  }
}

export function SearchResults({ searchParams }: SearchResultsProps) {
  const [query, setQuery] = useState(searchParams.q || '')
  const [currentPage, setCurrentPage] = useState(parseInt(searchParams.page || '1'))
  const pageSize = 12

  const { data, isLoading, error } = useQuery({
    queryKey: ['search', searchParams, currentPage],
    queryFn: async () => {
      if (!searchParams.q) return { items: [], totalCount: 0 }
      
      const params = new URLSearchParams()
      params.append('search', searchParams.q)
      if (searchParams.category) params.append('categoryId', searchParams.category)
      if (searchParams.sort) params.append('sortBy', searchParams.sort)
      params.append('page', currentPage.toString())
      params.append('pageSize', pageSize.toString())

      const response = await api.get(`/products?${params.toString()}`) as any
      return response.data as { items: Product[], totalCount: number }
    },
    enabled: !!searchParams.q,
  })

  useEffect(() => {
    setCurrentPage(1)
  }, [searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    const url = new URL(window.location.href)
    url.searchParams.set('q', query.trim())
    url.searchParams.delete('page')
    window.location.href = url.toString()
  }

  const clearSearch = () => {
    setQuery('')
    window.location.href = '/search'
  }

  const products = data?.items || []
  const totalPages = Math.ceil((data?.totalCount || 0) / pageSize)

  return (
    <div className="max-w-6xl mx-auto">
      {/* Search Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {searchParams.q ? `"${searchParams.q}" için arama sonuçları` : 'Arama'}
        </h1>
        
        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative max-w-2xl">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ürün, kategori veya marka ara..."
              className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
        </form>

        {searchParams.q && (
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              {isLoading ? 'Aranıyor...' : `${data?.totalCount || 0} sonuç bulundu`}
            </p>
            
            {/* Sort Options */}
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
                url.searchParams.delete('page')
                window.location.href = url.toString()
              }}
            >
              <option value="">Relevans</option>
              <option value="name">İsme Göre</option>
              <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
              <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
              <option value="newest">En Yeni</option>
              <option value="popular">En Popüler</option>
            </select>
          </div>
        )}
      </motion.div>

      {/* Search Results */}
      {!searchParams.q ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center py-16"
        >
          <Search className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Arama yapın</h2>
          <p className="text-gray-600 mb-8">
            Yukarıdaki arama kutusunu kullanarak ürün arayabilirsiniz
          </p>
          
          {/* Popular Searches */}
          <div className="max-w-2xl mx-auto">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Popüler Aramalar</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {['Laptop', 'Telefon', 'Kulaklık', 'Oyun', 'Kitap', 'Giyim'].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setQuery(term)
                    const url = new URL(window.location.href)
                    url.searchParams.set('q', term)
                    window.location.href = url.toString()
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors text-sm"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      ) : isLoading ? (
        <div className="flex justify-center items-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      ) : error ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-16"
        >
          <p className="text-red-600 mb-4">Arama sırasında bir hata oluştu.</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Tekrar Dene
          </button>
        </motion.div>
      ) : products.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-16"
        >
          <Search className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Sonuç bulunamadı</h2>
          <p className="text-gray-600 mb-8">
            "{searchParams.q}" için hiçbir ürün bulunamadı. Farklı anahtar kelimeler deneyin.
          </p>
          <button
            onClick={clearSearch}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Aramayı Temizle
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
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
        </motion.div>
      )}
    </div>
  )
}
