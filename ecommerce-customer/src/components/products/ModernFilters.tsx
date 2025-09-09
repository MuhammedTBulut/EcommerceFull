'use client'

import { useState, useEffect } from 'react'
import { useCategories } from '@/lib/hooks'
import { ChevronDownIcon, FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useRouter, useSearchParams } from 'next/navigation'

interface ModernFiltersProps {
  searchParams: {
    category?: string
    search?: string
    sort?: string
    page?: string
    minPrice?: string
    maxPrice?: string
  }
}

export function ModernFilters({ searchParams }: ModernFiltersProps) {
  const router = useRouter()
  const urlSearchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)
  const [tempPrice, setTempPrice] = useState({
    min: searchParams.minPrice || '',
    max: searchParams.maxPrice || ''
  })

  const { data: categoriesData } = useCategories()
  const categories = categoriesData?.categories || []

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(urlSearchParams.toString())
    
    if (value && value !== '') {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    
    // Always reset to page 1 when filters change
    params.delete('page')
    
    router.push(`/products?${params.toString()}`)
  }

  const applyPriceFilter = () => {
    const params = new URLSearchParams(urlSearchParams.toString())
    
    if (tempPrice.min) {
      params.set('minPrice', tempPrice.min)
    } else {
      params.delete('minPrice')
    }
    
    if (tempPrice.max) {
      params.set('maxPrice', tempPrice.max)
    } else {
      params.delete('maxPrice')
    }
    
    params.delete('page')
    router.push(`/products?${params.toString()}`)
  }

  const clearAllFilters = () => {
    router.push('/products')
    setTempPrice({ min: '', max: '' })
  }

  const hasActiveFilters = searchParams.category || searchParams.minPrice || searchParams.maxPrice

  const quickPrices = [
    { label: '0-100₺', min: '0', max: '100' },
    { label: '100-500₺', min: '100', max: '500' },
    { label: '500-1000₺', min: '500', max: '1000' },
    { label: '1000₺+', min: '1000', max: '' }
  ]

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="px-4 py-3">
        {/* Mobile Filter Toggle */}
        <div className="flex items-center justify-between lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <FunnelIcon className="w-4 h-4" />
            <span>Filtreler</span>
            {hasActiveFilters && (
              <span className="bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full">
                Aktif
              </span>
            )}
          </button>
          
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Temizle
            </button>
          )}
        </div>

        {/* Desktop Filters - Horizontal Layout */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* Categories */}
          <div className="relative group">
            <button className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors py-2">
              <span>Kategori</span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>
            
            <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20">
              <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                <button
                  onClick={() => updateFilter('category', null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    !searchParams.category
                      ? 'bg-emerald-50 text-emerald-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Tüm Kategoriler
                </button>
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => updateFilter('category', category.id.toString())}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      searchParams.category === category.id.toString()
                        ? 'bg-emerald-50 text-emerald-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price Range */}
          <div className="relative group">
            <button className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors py-2">
              <span>Fiyat</span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>
            
            <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20">
              <div className="p-4 space-y-4">
                {/* Quick Price Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  {quickPrices.map(price => (
                    <button
                      key={price.label}
                      onClick={() => {
                        setTempPrice({ min: price.min, max: price.max })
                        updateFilter('minPrice', price.min)
                        if (price.max) updateFilter('maxPrice', price.max)
                        else updateFilter('maxPrice', null)
                      }}
                      className="px-3 py-2 text-xs bg-gray-50 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
                    >
                      {price.label}
                    </button>
                  ))}
                </div>
                
                {/* Custom Price Range */}
                <div className="border-t pt-4">
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="Min"
                        value={tempPrice.min}
                        onChange={(e) => setTempPrice(prev => ({ ...prev, min: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                    <div className="flex items-center text-gray-400">-</div>
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="Max"
                        value={tempPrice.max}
                        onChange={(e) => setTempPrice(prev => ({ ...prev, max: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                  <button
                    onClick={applyPriceFilter}
                    className="w-full mt-3 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Uygula
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sort */}
          <div className="flex-1 flex justify-end">
            <select
              value={searchParams.sort || ''}
              onChange={(e) => updateFilter('sort', e.target.value || null)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
            >
              <option value="">Varsayılan Sıralama</option>
              <option value="name">İsme Göre (A-Z)</option>
              <option value="name-desc">İsme Göre (Z-A)</option>
              <option value="price">Fiyat (Düşükten Yükseğe)</option>
              <option value="price-desc">Fiyat (Yüksekten Düşüğe)</option>
              <option value="newest">En Yeni</option>
            </select>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center space-x-1 text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              <XMarkIcon className="w-4 h-4" />
              <span>Temizle</span>
            </button>
          )}
        </div>

        {/* Mobile Filters Panel */}
        {isOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-gray-200 space-y-4">
            {/* Categories */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Kategori</h3>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                <button
                  onClick={() => updateFilter('category', null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    !searchParams.category
                      ? 'bg-emerald-50 text-emerald-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Tüm Kategoriler
                </button>
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => updateFilter('category', category.id.toString())}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      searchParams.category === category.id.toString()
                        ? 'bg-emerald-50 text-emerald-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Fiyat Aralığı</h3>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {quickPrices.map(price => (
                  <button
                    key={price.label}
                    onClick={() => {
                      setTempPrice({ min: price.min, max: price.max })
                      updateFilter('minPrice', price.min)
                      if (price.max) updateFilter('maxPrice', price.max)
                      else updateFilter('maxPrice', null)
                    }}
                    className="px-3 py-2 text-xs bg-gray-50 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
                  >
                    {price.label}
                  </button>
                ))}
              </div>
              <div className="flex space-x-3">
                <input
                  type="number"
                  placeholder="Min fiyat"
                  value={tempPrice.min}
                  onChange={(e) => setTempPrice(prev => ({ ...prev, min: e.target.value }))}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <input
                  type="number"
                  placeholder="Max fiyat"
                  value={tempPrice.max}
                  onChange={(e) => setTempPrice(prev => ({ ...prev, max: e.target.value }))}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <button
                onClick={applyPriceFilter}
                className="w-full mt-2 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Fiyat Filtresi Uygula
              </button>
            </div>

            {/* Sort */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Sıralama</h3>
              <select
                value={searchParams.sort || ''}
                onChange={(e) => updateFilter('sort', e.target.value || null)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
              >
                <option value="">Varsayılan Sıralama</option>
                <option value="name">İsme Göre (A-Z)</option>
                <option value="name-desc">İsme Göre (Z-A)</option>
                <option value="price">Fiyat (Düşükten Yükseğe)</option>
                <option value="price-desc">Fiyat (Yüksekten Düşüğe)</option>
                <option value="newest">En Yeni</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
