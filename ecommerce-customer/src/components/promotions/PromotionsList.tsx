'use client'
import React from 'react'
import { useActivePromotions } from '@/lib/hooks'
import { Sparkles } from 'lucide-react'

export default function PromotionsList() {
  const { data, isLoading } = useActivePromotions()

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Sparkles className="w-6 h-6 text-amber-500" />
        <h1 className="text-3xl font-bold tracking-tight">Aktif Kampanyalar</h1>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-40 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse" />
          ))}
        </div>
      )}

      {!isLoading && (!data || data.length === 0) && (
        <div className="text-center py-20 text-gray-500">Şu anda aktif kampanya bulunmuyor.</div>
      )}

      {!isLoading && data && data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((promo: any) => (
            <div key={promo.id} className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition p-6">
              <div className="flex flex-col h-full">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-emerald-600 transition">{promo.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">{promo.description}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">%{promo.discountPercent} İndirim</span>
                  <span className="text-xs text-gray-500">{new Date(promo.endDate).toLocaleDateString('tr-TR')} bitiş</span>
                </div>
              </div>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-emerald-50/40 to-transparent"/>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
