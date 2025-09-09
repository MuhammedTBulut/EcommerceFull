'use client'
import React from 'react'
import { useBanners } from '@/lib/hooks'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BannersCarousel() {
  const { data: banners, isLoading } = useBanners()
  const [index, setIndex] = React.useState(0)
  const timerRef = React.useRef<any>(null)

  React.useEffect(() => {
    if (!banners || banners.length === 0) return
    timerRef.current = setInterval(() => {
      setIndex(i => (i + 1) % banners.length)
    }, 6000)
    return () => clearInterval(timerRef.current)
  }, [banners])

  const next = () => banners && setIndex((index + 1) % banners.length)
  const prev = () => banners && setIndex((index - 1 + banners.length) % banners.length)

  return (
    <div className='relative rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-white mb-10'>
      <div className='aspect-[16/5] relative flex items-stretch'>
        {isLoading && (
          <div className='w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse'/>
        )}
        <AnimatePresence initial={false}>
          {banners && banners[index] && (
            <motion.div
              key={banners[index].id || index}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className='absolute inset-0 flex'
            >
              <div className='flex-1 p-10 lg:p-16 flex flex-col justify-center relative z-10'>
                <div className='max-w-xl'>
                  <span className='inline-flex items-center rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium px-3 py-1 mb-4'>Öne Çıkan</span>
                  <h3 className='text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-gray-900'>{banners[index].title || 'Kampanya Başlığı'}</h3>
                  <p className='text-gray-600 mb-6 leading-relaxed'>{banners[index].subtitle || banners[index].description || 'Sezonun en yeni ürünlerini keşfedin.'}</p>
                  {banners[index].primaryButtonText && (
                    <a href={banners[index].primaryButtonUrl || '#'} className='inline-flex items-center rounded-xl bg-emerald-600 text-white px-6 py-3 text-sm font-medium shadow-sm hover:bg-emerald-700 transition'>
                      {banners[index].primaryButtonText}
                    </a>
                  )}
                </div>
              </div>
              <div className='hidden md:block flex-1 relative'>
                <div className='absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-white' />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {banners && banners.length > 1 && (
        <>
          <button onClick={prev} className='absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full backdrop-blur bg-white/70 flex items-center justify-center hover:bg-white shadow-sm'>
            <ChevronLeft className='w-5 h-5'/>
          </button>
          <button onClick={next} className='absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full backdrop-blur bg-white/70 flex items-center justify-center hover:bg-white shadow-sm'>
            <ChevronRight className='w-5 h-5'/>
          </button>
          <div className='absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2'>
            {banners.map((_:any,i:number) => (
              <button key={i} onClick={() => setIndex(i)} className={`w-2.5 h-2.5 rounded-full transition ${i===index ? 'bg-emerald-600' : 'bg-emerald-300/60 hover:bg-emerald-400'}`}/>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
