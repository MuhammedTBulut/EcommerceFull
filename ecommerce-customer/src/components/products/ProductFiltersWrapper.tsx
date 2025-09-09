'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { ProductFilters } from './ProductFilters'
import { apiClient } from '@/lib/api'
import { Category } from '@/types'

interface ProductFiltersWrapperProps {
  searchParams: {
    category?: string
    search?: string
    sort?: string
    page?: string
    minPrice?: string
    maxPrice?: string
  }
}

export function ProductFiltersWrapper({ searchParams }: ProductFiltersWrapperProps) {
  const router = useRouter()
  const urlSearchParams = useSearchParams()
  
  // Fetch categories for filter options
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiClient.getCategories()
  })

  // Parse search params into filter options
  const currentCategory = searchParams.category ? parseInt(searchParams.category) : undefined
  const currentSort = searchParams.sort || 'newest'
  const currentMinPrice = searchParams.minPrice ? parseInt(searchParams.minPrice) : 0
  const currentMaxPrice = searchParams.maxPrice ? parseInt(searchParams.maxPrice) : 10000
  const currentPriceRange: [number, number] = [currentMinPrice, currentMaxPrice]

  const filterOptions = {
    categories,
    minPrice: 0,
    maxPrice: 10000,
    searchQuery: searchParams.search || '',
    sortBy: currentSort,
    selectedCategory: currentCategory,
    priceRange: currentPriceRange
  }

  const handleFiltersChange = (filters: Partial<typeof filterOptions>) => {
    const params = new URLSearchParams(urlSearchParams.toString())
    
    // Update URL parameters based on filter changes
    if (filters.selectedCategory !== undefined) {
      if (filters.selectedCategory) {
        params.set('category', filters.selectedCategory.toString())
      } else {
        params.delete('category')
      }
    }
    
    if (filters.sortBy) {
      params.set('sort', filters.sortBy)
    }
    
    if (filters.priceRange) {
      if (filters.priceRange[0] > 0) {
        params.set('minPrice', filters.priceRange[0].toString())
      } else {
        params.delete('minPrice')
      }
      
      if (filters.priceRange[1] < 10000) {
        params.set('maxPrice', filters.priceRange[1].toString())
      } else {
        params.delete('maxPrice')
      }
    }
    
    if (filters.searchQuery !== undefined) {
      if (filters.searchQuery) {
        params.set('search', filters.searchQuery)
      } else {
        params.delete('search')
      }
    }
    
    // Remove page parameter when filters change
    params.delete('page')
    
    // Navigate to new URL
    router.push(`/products?${params.toString()}`)
  }

  return (
    <ProductFilters 
      options={filterOptions}
      onFiltersChange={handleFiltersChange}
      isLoading={false}
    />
  )
}
