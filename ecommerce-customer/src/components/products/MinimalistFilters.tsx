'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { ChevronDown, Filter, X } from 'lucide-react'
import { apiClient } from '@/lib/api'
import { Category } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'

interface MinimalistFiltersProps {
  searchParams: {
    category?: string
    search?: string
    sort?: string
    page?: string
    minPrice?: string
    maxPrice?: string
  }
}

const sortOptions = [
  { value: 'newest', label: 'En Yeni' },
  { value: 'price-asc', label: 'Fiyat: Düşük → Yüksek' },
  { value: 'price-desc', label: 'Fiyat: Yüksek → Düşük' },
  { value: 'name', label: 'A-Z' },
]

export function MinimalistFilters({ searchParams }: MinimalistFiltersProps) {
  const router = useRouter()
  const urlSearchParams = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiClient.getCategories()
  })

  const currentCategory = searchParams.category ? parseInt(searchParams.category) : undefined
  const currentSort = searchParams.sort || 'newest'

  const activeFiltersCount = [
    searchParams.category,
    searchParams.minPrice,
    searchParams.maxPrice,
    searchParams.search,
  ].filter(Boolean).length

  const updateFilters = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(urlSearchParams.toString())
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })
    
    params.delete('page') // Reset page when filters change
    router.push(`/products?${params.toString()}`)
  }

  const clearAllFilters = () => {
    router.push('/products')
  }

  return (
    <div className="mb-6">
      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Ürünler</h2>
        <div className="flex items-center gap-3">
          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={currentSort}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            <Filter className="w-4 h-4" />
            Filtreler
            {activeFiltersCount > 0 && (
              <span className="bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-gray-600">Aktif filtreler:</span>
          <div className="flex flex-wrap gap-2">
            {searchParams.category && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {categories.find(c => c.id === parseInt(searchParams.category!))?.name || 'Kategori'}
                <button
                  onClick={() => updateFilters({ category: undefined })}
                  className="hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {(searchParams.minPrice || searchParams.maxPrice) && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                {searchParams.minPrice || '0'}₺ - {searchParams.maxPrice || '∞'}₺
                <button
                  onClick={() => updateFilters({ minPrice: undefined, maxPrice: undefined })}
                  className="hover:bg-green-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {searchParams.search && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                "{searchParams.search}"
                <button
                  onClick={() => updateFilters({ search: undefined })}
                  className="hover:bg-purple-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
          <button
            onClick={clearAllFilters}
            className="text-sm text-red-600 hover:text-red-800 ml-2"
          >
            Tümünü Temizle
          </button>
        </div>
      )}

      {/* Expandable Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Categories */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori
                </label>
                <select
                  value={currentCategory || ''}
                  onChange={(e) => updateFilters({ category: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">Tüm Kategoriler</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Fiyat
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={searchParams.minPrice || ''}
                  onChange={(e) => updateFilters({ minPrice: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Fiyat
                </label>
                <input
                  type="number"
                  placeholder="Sınırsız"
                  value={searchParams.maxPrice || ''}
                  onChange={(e) => updateFilters({ maxPrice: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Quick Price Filters */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hızlı Fiyat Seçimi
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '0-500₺', min: '0', max: '500' },
                  { label: '500-1000₺', min: '500', max: '1000' },
                  { label: '1000-5000₺', min: '1000', max: '5000' },
                  { label: '5000₺+', min: '5000', max: undefined },
                ].map(range => (
                  <button
                    key={range.label}
                    onClick={() => updateFilters({ minPrice: range.min, maxPrice: range.max })}
                    className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                      searchParams.minPrice === range.min && searchParams.maxPrice === range.max
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
