import { useQuery, UseQueryResult } from '@tanstack/react-query'
import apiClient from '@/lib/api'
import { 
  CompanyInfo, 
  Statistics, 
  TrustValues, 
  Services, 
  SiteConfig,
  HeroSectionDTO,
  PromotionListDTO,
  PromotionDetailDTO 
} from '@/types'

// ===== SITE SETTINGS HOOKS =====

export const useSiteConfig = (): UseQueryResult<SiteConfig, Error> => {
  return useQuery<SiteConfig, Error>({
    queryKey: ['siteConfig'],
    queryFn: () => apiClient.getSiteConfig(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}

export const useCompanyInfo = (): UseQueryResult<CompanyInfo, Error> => {
  return useQuery<CompanyInfo, Error>({
    queryKey: ['companyInfo'],
    queryFn: () => apiClient.getCompanyInfo(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

export const useStatistics = (): UseQueryResult<Statistics, Error> => {
  return useQuery<Statistics, Error>({
    queryKey: ['statistics'],
    queryFn: () => apiClient.getStatistics(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

export const useTrustValues = (): UseQueryResult<TrustValues, Error> => {
  return useQuery<TrustValues, Error>({
    queryKey: ['trustValues'],
    queryFn: () => apiClient.getTrustValues(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

export const useServices = (): UseQueryResult<Services, Error> => {
  return useQuery<Services, Error>({
    queryKey: ['services'],
    queryFn: () => apiClient.getServices(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// ===== HERO SECTIONS HOOKS =====

export const useHeroSections = (): UseQueryResult<HeroSectionDTO[], Error> => {
  return useQuery<HeroSectionDTO[], Error>({
    queryKey: ['heroSections'],
    queryFn: () => apiClient.getHeroSections(),
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useHeroSection = (id: number): UseQueryResult<HeroSectionDTO, Error> => {
  return useQuery<HeroSectionDTO, Error>({
    queryKey: ['heroSection', id],
    queryFn: () => apiClient.getHeroSection(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  })
}

// ===== PROMOTIONS HOOKS =====

export const useActivePromotions = (): UseQueryResult<PromotionListDTO[], Error> => {
  return useQuery<PromotionListDTO[], Error>({
    queryKey: ['activePromotions'],
    queryFn: () => apiClient.getActivePromotions(),
    staleTime: 1 * 60 * 1000, // 1 minute
    gcTime: 3 * 60 * 1000, // 3 minutes
  })
}

export const usePromotion = (id: number): UseQueryResult<PromotionDetailDTO, Error> => {
  return useQuery<PromotionDetailDTO, Error>({
    queryKey: ['promotion', id],
    queryFn: () => apiClient.getPromotion(id),
    enabled: !!id,
    staleTime: 1 * 60 * 1000,
    gcTime: 3 * 60 * 1000,
  })
}

// ===== UTILITY HOOKS =====

// Multi-tenant site data hook - combines all essential site settings
export const useSiteData = () => {
  const companyInfo = useCompanyInfo()
  const statistics = useStatistics()
  const trustValues = useTrustValues()
  const services = useServices()
  const heroSections = useHeroSections()
  const promotions = useActivePromotions()

  return {
    companyInfo,
    statistics,
    trustValues,
    services,
    heroSections,
    promotions,
    isLoading: companyInfo.isLoading || statistics.isLoading || trustValues.isLoading || services.isLoading,
    isError: companyInfo.isError || statistics.isError || trustValues.isError || services.isError,
    error: companyInfo.error || statistics.error || trustValues.error || services.error,
  }
}

// Check if site is properly configured
export const useSiteConfigStatus = () => {
  const siteConfig = useSiteConfig()
  
  return {
    isConfigured: !!siteConfig.data?.companyInfo?.companyName,
    isLoading: siteConfig.isLoading,
    config: siteConfig.data,
    error: siteConfig.error,
  }
}
