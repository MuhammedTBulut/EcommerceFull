'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store'

interface AuthGuardProps {
  children: React.ReactNode
  redirectTo?: string
  requireAuth?: boolean
}

export function AuthGuard({ children, redirectTo = '/auth/login', requireAuth = true }: AuthGuardProps) {
  const router = useRouter()
  const { user } = useAuthStore()

  useEffect(() => {
    if (requireAuth && !user) {
      // Redirect to login with return URL
      const currentPath = window.location.pathname + window.location.search
      router.push(`${redirectTo}?redirect=${encodeURIComponent(currentPath)}`)
    }
  }, [user, requireAuth, redirectTo, router])

  if (requireAuth && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Yönlendiriliyor...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
