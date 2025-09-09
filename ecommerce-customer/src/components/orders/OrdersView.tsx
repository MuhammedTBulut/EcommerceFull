'use client'
import React from 'react'
import { useOrders } from '@/lib/hooks'
import { Package, Clock, CheckCircle2, XCircle, RefreshCcw } from 'lucide-react'

function statusBadge(status: string) {
  const map: Record<string, string> = {
    Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    Processing: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
    Shipped: 'bg-blue-50 text-blue-700 ring-blue-200',
    Delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Cancelled: 'bg-red-50 text-red-700 ring-red-200'
  }
  return map[status] || 'bg-gray-50 text-gray-600 ring-gray-200'
}

export default function OrdersView() {
  const { data, isLoading, refetch, isRefetching } = useOrders()

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3"><Package className='w-7 h-7 text-emerald-600'/>Siparişlerim</h1>
        <button onClick={() => refetch()} className='flex items-center gap-2 text-sm px-3 py-2 rounded-lg border hover:bg-white'>
          <RefreshCcw className={`w-4 h-4 ${isRefetching && 'animate-spin'}`}/>
          Yenile
        </button>
      </div>

      {isLoading && (
        <div className='space-y-4'>
          {Array.from({ length: 4 }).map((_,i) => (
            <div key={i} className='h-28 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 animate-pulse'/>
          ))}
        </div>
      )}

      {!isLoading && data && data.length === 0 && (
        <div className='text-center py-20'>
          <Package className='w-12 h-12 text-gray-300 mx-auto mb-4'/>
          <h3 className='text-lg font-medium text-gray-900 mb-2'>Henüz siparişiniz yok</h3>
          <p className='text-gray-600'>İlk siparişinizi vererek bu alanı doldurun.</p>
        </div>
      )}

      {!isLoading && data && data.length > 0 && (
        <div className='space-y-4'>
          {data.map((order: any) => (
            <div key={order.id} className='bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden group'>
              <div className='p-5 flex flex-col sm:flex-row sm:items-center gap-4'>
                <div className='flex-1 min-w-0'>
                  <div className='flex flex-wrap items-center gap-3 mb-2'>
                    <span className='font-semibold text-gray-900'>Sipariş #{order.id}</span>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusBadge(order.status)}`}>{order.status}</span>
                  </div>
                  <div className='text-sm text-gray-600 flex flex-wrap gap-x-6 gap-y-1'>
                    <span>{new Date(order.createdAt).toLocaleDateString('tr-TR')}</span>
                    <span>{order.items?.length || 0} ürün</span>
                    <span className='font-medium text-emerald-600'>{order.total?.toFixed(2)} ₺</span>
                  </div>
                </div>
                <div className='flex gap-2'>
                  <button className='text-sm px-4 py-2 rounded-lg border bg-white hover:bg-gray-50'>Detay</button>
                  <button className='text-sm px-4 py-2 rounded-lg border bg-white hover:bg-gray-50'>Fatura</button>
                </div>
              </div>
              {order.items && order.items.length > 0 && (
                <div className='border-t bg-gray-50/30 p-4 grid grid-cols-2 md:grid-cols-4 gap-4'>
                  {order.items.slice(0,4).map((it:any) => (
                    <div key={it.id} className='text-xs text-gray-600 flex flex-col'>
                      <span className='font-medium text-gray-800 line-clamp-1'>{it.productName}</span>
                      <span>{it.quantity} x {it.price} ₺</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
