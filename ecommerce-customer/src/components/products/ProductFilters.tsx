'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, ChevronDown, Star, TrendingUp, Zap, Crown } from 'lucide-react'
import { Category } from '@/types'
import { formatPrice } from '@/lib/utils'

interface FilterOptions {
  categories: Category[]
  minPrice: number
  maxPrice: number
  searchQuery: string
  sortBy: string
  selectedCategory?: number
  priceRange: [number, number]
}

interface ProductFiltersProps {
  options: FilterOptions
  onFiltersChange: (filters: Partial<FilterOptions>) => void
  isLoading?: boolean
}

const sortOptions = [
  { value: 'newest', label: 'En Yeni', icon: Zap },
  { value: 'oldest', label: 'En Eski', icon: Zap },
  { value: 'price-asc', label: 'Fiyat (Düşük → Yüksek)', icon: TrendingUp },
  { value: 'price-desc', label: 'Fiyat (Yüksek → Düşük)', icon: TrendingUp },
  { value: 'rating', label: 'En Yüksek Puan', icon: Star },
  { value: 'popular', label: 'En Popüler', icon: Crown },
]

const quickPriceRanges = [
  { label: '0-100 TL', min: 0, max: 100 },
  { label: '100-500 TL', min: 100, max: 500 },
  { label: '500-1000 TL', min: 500, max: 1000 },
  { label: '1000+ TL', min: 1000, max: 10000 },
]

export function ProductFilters({ options, onFiltersChange, isLoading }: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(options?.priceRange || [0, 10000])

  useEffect(() => {
    if (options?.priceRange) {
      setLocalPriceRange(options.priceRange)
    }
  }, [options?.priceRange])

  const activeFiltersCount = [
    options?.selectedCategory && options.selectedCategory > 0,
    options?.priceRange && (options.priceRange[0] > (options.minPrice || 0) || options.priceRange[1] < (options.maxPrice || 10000)),
    options?.searchQuery && options.searchQuery.length > 0,
  ].filter(Boolean).length

  const handlePriceChange = (index: 0 | 1, value: number) => {
    const newRange: [number, number] = [...localPriceRange]
    newRange[index] = value
    
    // Ensure min doesn't exceed max and vice versa
    if (index === 0 && value > newRange[1]) {
      newRange[1] = value
    }
    if (index === 1 && value < newRange[0]) {
      newRange[0] = value
    }
    
    setLocalPriceRange(newRange)
  }

  const applyPriceFilter = () => {
    onFiltersChange({ priceRange: localPriceRange })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      selectedCategory: undefined,
      priceRange: [options?.minPrice || 0, options?.maxPrice || 10000],
      searchQuery: '',
      sortBy: 'newest'
    })
    setLocalPriceRange([options?.minPrice || 0, options?.maxPrice || 10000])
  }

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section)
  }

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filtreler</span>
          {activeFiltersCount > 0 && (
            <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:block space-y-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Filtreler</h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Temizle ({activeFiltersCount})
              </button>
            )}
          </div>

          {/* Sort Options */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">Sıralama</label>
            <select
              value={options?.sortBy || 'newest'}
              onChange={(e) => onFiltersChange({ sortBy: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              disabled={isLoading}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Categories */}
        {options?.categories && options.categories.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Kategoriler</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              <button
                onClick={() => onFiltersChange({ selectedCategory: undefined })}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  !options.selectedCategory
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                Tüm Kategoriler
              </button>
              {options.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onFiltersChange({ selectedCategory: category.id })}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    options.selectedCategory === category.id
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Price Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Hızlı Fiyat</h3>
          <div className="grid grid-cols-1 gap-2">
            {quickPriceRanges.map((range) => (
              <button
                key={range.label}
                onClick={() => onFiltersChange({ priceRange: [range.min, range.max] })}
                className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                  options?.priceRange && options.priceRange[0] === range.min && options.priceRange[1] === range.max
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Price Range */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Fiyat Aralığı</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">Min</label>
                <input
                  type="number"
                  min={options?.minPrice || 0}
                  max={options?.maxPrice || 10000}
                  value={localPriceRange[0]}
                  onChange={(e) => handlePriceChange(0, Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">Max</label>
                <input
                  type="number"
                  min={options?.minPrice || 0}
                  max={options?.maxPrice || 10000}
                  value={localPriceRange[1]}
                  onChange={(e) => handlePriceChange(1, Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div className="text-sm text-gray-600 text-center">
              {formatPrice(localPriceRange[0])} - {formatPrice(localPriceRange[1])}
            </div>
            <button
              onClick={applyPriceFilter}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Uygula
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-80 bg-white z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Filtreler</h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Sort */}
                <div className="mb-6">
                  <button
                    onClick={() => toggleSection('sort')}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="font-medium">Sıralama</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${
                      activeSection === 'sort' ? 'rotate-180' : ''
                    }`} />
                  </button>
                  <AnimatePresence>
                    {activeSection === 'sort' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-2 space-y-2"
                      >
                        {sortOptions.map((option) => {
                          const Icon = option.icon
                          return (
                            <button
                              key={option.value}
                              onClick={() => {
                                onFiltersChange({ sortBy: option.value })
                                setActiveSection(null)
                              }}
                              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                                options.sortBy === option.value
                                  ? 'bg-indigo-50 text-indigo-700'
                                  : 'hover:bg-gray-50'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                              <span>{option.label}</span>
                            </button>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Categories */}
                {options.categories.length > 0 && (
                  <div className="mb-6">
                    <button
                      onClick={() => toggleSection('categories')}
                      className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="font-medium">Kategoriler</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        activeSection === 'categories' ? 'rotate-180' : ''
                      }`} />
                    </button>
                    <AnimatePresence>
                      {activeSection === 'categories' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-2 space-y-2 max-h-64 overflow-y-auto"
                        >
                          <button
                            onClick={() => {
                              onFiltersChange({ selectedCategory: undefined })
                              setActiveSection(null)
                            }}
                            className={`w-full text-left p-3 rounded-lg transition-colors ${
                              !options.selectedCategory
                                ? 'bg-indigo-50 text-indigo-700'
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            Tüm Kategoriler
                          </button>
                          {options.categories.map((category) => (
                            <button
                              key={category.id}
                              onClick={() => {
                                onFiltersChange({ selectedCategory: category.id })
                                setActiveSection(null)
                              }}
                              className={`w-full text-left p-3 rounded-lg transition-colors ${
                                options.selectedCategory === category.id
                                  ? 'bg-indigo-50 text-indigo-700'
                                  : 'hover:bg-gray-50'
                              }`}
                            >
                              {category.name}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Mobile Price Range */}
                <div className="mb-6">
                  <button
                    onClick={() => toggleSection('price')}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="font-medium">Fiyat Aralığı</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${
                      activeSection === 'price' ? 'rotate-180' : ''
                    }`} />
                  </button>
                  <AnimatePresence>
                    {activeSection === 'price' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-2 space-y-3"
                      >
                        {/* Quick Price Buttons */}
                        <div className="grid grid-cols-2 gap-2">
                          {quickPriceRanges.map((range) => (
                            <button
                              key={range.label}
                              onClick={() => {
                                onFiltersChange({ priceRange: [range.min, range.max] })
                                setLocalPriceRange([range.min, range.max])
                              }}
                              className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                                options.priceRange[0] === range.min && options.priceRange[1] === range.max
                                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                                  : 'bg-gray-50 hover:bg-gray-100'
                              }`}
                            >
                              {range.label}
                            </button>
                          ))}
                        </div>
                        
                        {/* Custom Range */}
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <div className="flex-1">
                              <label className="block text-xs text-gray-500 mb-1">Min</label>
                              <input
                                type="number"
                                min={options.minPrice}
                                max={options.maxPrice}
                                value={localPriceRange[0]}
                                onChange={(e) => handlePriceChange(0, Number(e.target.value))}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                              />
                            </div>
                            <div className="flex-1">
                              <label className="block text-xs text-gray-500 mb-1">Max</label>
                              <input
                                type="number"
                                min={options.minPrice}
                                max={options.maxPrice}
                                value={localPriceRange[1]}
                                onChange={(e) => handlePriceChange(1, Number(e.target.value))}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              applyPriceFilter()
                              setActiveSection(null)
                            }}
                            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                          >
                            Uygula
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <button
                    onClick={() => {
                      clearAllFilters()
                      setIsOpen(false)
                    }}
                    className="w-full bg-red-50 text-red-600 py-3 rounded-lg hover:bg-red-100 transition-colors font-medium"
                  >
                    Tüm Filtreleri Temizle ({activeFiltersCount})
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
