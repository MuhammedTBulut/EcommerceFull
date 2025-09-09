'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Star, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { HeroSection as HeroSectionType } from '@/types'

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // Fetch hero sections from API
  const { data: heroSections = [], isLoading } = useQuery({
    queryKey: ['hero-sections'],
    queryFn: () => apiClient.get<HeroSectionType[]>('/hero-sections'),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  // Auto-advance slides
  useEffect(() => {
    if (heroSections.length <= 1) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSections.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [heroSections.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSections.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSections.length) % heroSections.length)
  }

  if (isLoading) {
    return (
      <section className="relative h-[70vh] lg:h-[80vh] bg-gradient-to-br from-primary-600 to-primary-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center justify-center">
          <div className="loading-shimmer w-96 h-32 rounded-lg" />
        </div>
      </section>
    )
  }

  if (!heroSections.length) {
    return (
      <DefaultHeroSection />
    )
  }

  const currentHero = heroSections[currentSlide]

  return (
    <section className="relative h-[70vh] lg:h-[80vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          {currentHero.backgroundImageUrl && (
            <Image
              src={currentHero.backgroundImageUrl}
              alt={currentHero.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          )}
          
          {/* Overlay */}
          <div className={`absolute inset-0 ${
            currentHero.theme === 'dark' 
              ? 'bg-black/50' 
              : 'bg-gradient-to-r from-black/60 to-black/30'
          }`} />
          
          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto container-padding w-full">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {currentHero.subtitle && (
                    <span className="inline-block px-4 py-2 bg-primary-600/20 backdrop-blur-sm border border-primary-400/30 rounded-full text-primary-200 text-sm font-medium mb-6">
                      {currentHero.subtitle}
                    </span>
                  )}
                  
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    {currentHero.title}
                  </h1>
                  
                  {currentHero.description && (
                    <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                      {currentHero.description}
                    </p>
                  )}
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    {currentHero.primaryButtonText && (
                      <Link 
                        href={currentHero.primaryButtonUrl || '/products'}
                        className="btn btn-primary btn-xl group"
                      >
                        {currentHero.primaryButtonText}
                        <ShoppingCart className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform duration-200" />
                      </Link>
                    )}
                    
                    {currentHero.secondaryButtonText && (
                      <Link 
                        href={currentHero.secondaryButtonUrl || '/about'}
                        className="btn btn-outline btn-xl group border-white text-white hover:bg-white hover:text-gray-900"
                      >
                        {currentHero.secondaryButtonText}
                        <Play className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform duration-200" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      {heroSections.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white hover:bg-white/30 transition-all duration-200 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white hover:bg-white/30 transition-all duration-200 z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
            {heroSections.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Trust Indicators */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-7xl mx-auto container-padding py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">4.8 Müşteri Puanı</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <ShoppingCart className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-gray-700">Ücretsiz Kargo</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span className="text-sm font-medium text-gray-700">Güvenli Ödeme</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">24</span>
              </div>
              <span className="text-sm font-medium text-gray-700">7/24 Destek</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function DefaultHeroSection() {
  return (
    <section className="relative h-[70vh] lg:h-[80vh] bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto container-padding w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-sm font-medium mb-6">
                🎉 Yeni Sezon Kampanyası
              </span>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Modern Alışverişin
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  Yeni Adresi
                </span>
              </h1>
              
              <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                En kaliteli ürünler, en uygun fiyatlar ve hızlı teslimat ile 
                alışveriş deneyiminizi yeniden tanımlıyoruz.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products" className="btn btn-primary btn-xl group">
                  Alışverişe Başla
                  <ShoppingCart className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform duration-200" />
                </Link>
                
                <Link href="/categories" className="btn btn-outline btn-xl group border-white text-white hover:bg-white hover:text-primary-600">
                  Kategorileri Keşfet
                  <Play className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform duration-200" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
