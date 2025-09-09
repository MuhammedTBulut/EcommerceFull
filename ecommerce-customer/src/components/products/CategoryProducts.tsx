import React from 'react'
import { slugify } from '@/lib/api'
import Link from 'next/link'
import { ArrowRight, Filter } from 'lucide-react'

interface Props {
  category: any
  products: any[]
  page: number
}

export default function CategoryProducts({ category, products, page }: Props) {
  if (!category) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-semibold mb-4">Kategori bulunamadı</h1>
        <p className="text-gray-600">Aradığınız kategori silinmiş veya hiç var olmadı.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">{category.name}</h1>
          {category.description && (
            <p className="text-gray-600 max-w-2xl">{category.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border rounded-lg text-sm flex items-center gap-2 hover:bg-gray-50"><Filter className='w-4 h-4'/>Filtreler</button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {products && products.length > 0 ? products.map((p:any) => (
          <Link key={p.id} href={`/products/${p.id}`} className="group block bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden">
            <div className="aspect-square bg-gray-100" />
            <div className="p-4">
              <h3 className="font-medium text-gray-900 line-clamp-1 group-hover:text-emerald-600 transition">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.categoryName}</p>
              <p className="mt-2 font-semibold text-emerald-600">{p.price} ₺</p>
            </div>
          </Link>
        )): (
          <div className='col-span-full text-center py-16 text-gray-500'>Bu kategoride ürün yok.</div>
        )}
      </div>

      {/* Pagination placeholder */}
      <div className="mt-12 flex justify-center">
        <nav className="flex gap-2">
          <button className="px-4 py-2 rounded-lg border bg-white text-sm disabled:opacity-40" disabled={page<=1}>Önceki</button>
          <button className="px-4 py-2 rounded-lg border bg-white text-sm">Sonraki</button>
        </nav>
      </div>
    </div>
  )
}
