'use client'
import React, { useState } from 'react'
import { useProductComments, useAddProductComment } from '@/lib/hooks'
import { Star, Send } from 'lucide-react'
import { useAuthStore } from '@/store'

interface Props { productId: number }

export default function ProductComments({ productId }: Props) {
  const { data, isLoading } = useProductComments(productId)
  const { mutateAsync, isPending } = useAddProductComment()
  const { user } = useAuthStore()
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(5)

  const submit = async () => {
    if (!content.trim()) return
    await mutateAsync({ productId, data: { content: content.trim(), rating } as any })
    setContent('')
    setRating(5)
  }

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-semibold mb-2'>Yorumlar</h3>
        {isLoading && <div className='text-sm text-gray-500'>Yükleniyor...</div>}
        {!isLoading && data && data.length === 0 && <div className='text-sm text-gray-500'>Henüz yorum yok.</div>}
        {!isLoading && data && data.length > 0 && (
          <div className='space-y-4'>
            {data.map((c:any) => (
              <div key={c.id} className='bg-white rounded-xl p-4 border border-gray-100'>
                <div className='flex items-center gap-2 mb-1'>
                  <span className='text-sm font-medium text-gray-800'>{c.userName || 'Kullanıcı'}</span>
                  <div className='flex'>{Array.from({ length: 5 }).map((_,i)=>(<Star key={i} className={`w-3 h-3 ${i < c.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}/>))}</div>
                </div>
                <p className='text-sm text-gray-600 leading-relaxed'>{c.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className='bg-gray-50 rounded-xl p-4'>
        {user ? (
          <div className='space-y-3'>
            <div className='flex items-center gap-1'>
              {Array.from({ length:5 }).map((_,i)=>(
                <button key={i} onClick={()=> setRating(i+1)}><Star className={`w-5 h-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}/></button>
              ))}
            </div>
            <textarea value={content} onChange={e=>setContent(e.target.value)} rows={3} placeholder='Deneyiminizi paylaşın' className='w-full text-sm rounded-lg border-gray-300 focus:ring-emerald-500 focus:border-emerald-500'/>
            <button disabled={!content.trim() || isPending} onClick={submit} className='inline-flex items-center gap-2 rounded-lg bg-emerald-600 text-white text-sm font-medium px-4 py-2 hover:bg-emerald-700 disabled:opacity-50'>
              <Send className='w-4 h-4'/> Gönder
            </button>
          </div>
        ) : (
          <p className='text-sm text-gray-500'>Yorum yapmak için giriş yapın.</p>
        )}
      </div>
    </div>
  )
}
