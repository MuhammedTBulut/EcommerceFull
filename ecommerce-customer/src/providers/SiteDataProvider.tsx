'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useSiteData } from '@/hooks/useSiteSettings'
import { CompanyInfo, Statistics, TrustValues, Services, HeroSectionDTO, PromotionListDTO } from '@/types'
import { UseQueryResult } from '@tanstack/react-query'

interface SiteDataContextType {
  companyInfo: UseQueryResult<CompanyInfo, Error>
  statistics: UseQueryResult<Statistics, Error>
  trustValues: UseQueryResult<TrustValues, Error>
  services: UseQueryResult<Services, Error>
  heroSections: UseQueryResult<HeroSectionDTO[], Error>
  promotions: UseQueryResult<PromotionListDTO[], Error>
  isLoading: boolean
  isError: boolean
  error: Error | null
}

const SiteDataContext = createContext<SiteDataContextType | undefined>(undefined)

interface SiteDataProviderProps {
  children: ReactNode
}

export function SiteDataProvider({ children }: SiteDataProviderProps) {
  const siteData = useSiteData()

  return (
    <SiteDataContext.Provider value={siteData}>
      {children}
    </SiteDataContext.Provider>
  )
}

export function useSiteDataContext() {
  const context = useContext(SiteDataContext)
  if (context === undefined) {
    throw new Error('useSiteDataContext must be used within a SiteDataProvider')
  }
  return context
}

// Loading component for site data
export function SiteDataLoader({ children }: { children: ReactNode }) {
  const { isLoading, isError, error } = useSiteDataContext()

  if (isError) {
    console.warn('Site data loading error:', error)
    // Still render children with fallback data
    return <>{children}</>
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner w-8 h-8 mx-auto mb-4" />
          <p className="text-gray-600">Site yükleniyor...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
