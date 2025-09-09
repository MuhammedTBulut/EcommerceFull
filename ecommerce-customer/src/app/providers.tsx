'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, ReactNode } from 'react'
import { SiteDataProvider } from '@/providers/SiteDataProvider'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            gcTime: 10 * 60 * 1000, // 10 minutes (was cacheTime)
            retry: (failureCount, error: any) => {
              // Don't retry on 4xx errors except 429
              if (error?.response?.status >= 400 && error?.response?.status < 500 && error?.response?.status !== 429) {
                return false
              }
              return failureCount < 3
            },
            refetchOnWindowFocus: false,
          },
          mutations: {
            retry: false,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <SiteDataProvider>
        {children}
      </SiteDataProvider>
    </QueryClientProvider>
  )
}
