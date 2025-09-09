'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Shield, Truck, RotateCcw, Headphones } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import api from '@/lib/api'
import { HeroSection as HeroSectionType } from '@/types'

export function HeroSection() {
  const { data: heroSections, isLoading } = useQuery({
    queryKey: ['hero-sections'],
    queryFn: async () => {
      const response = await api.get('/hero-sections') as any
      return response.data as HeroSectionType[]
    },
  })

  if (isLoading) {
    return (
      <div className="relative min-h-[600px] bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 animate-pulse">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
    )
  }

  const activeHero = heroSections?.[0] // İlk aktif hero'yu al

  if (!activeHero) {
    // Fallback hero section if no admin data
    return (
      <DefaultHeroSection />
    )
  }

  return (
    <section className="relative min-h-[600px] overflow-hidden">
      {/* Background Image */}
      {activeHero.backgroundImageUrl && (
        <div className="absolute inset-0">
          <Image
            src={activeHero.backgroundImageUrl}
            alt={activeHero.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className={`absolute inset-0 ${
            activeHero.theme === 'dark' ? 'bg-black/50' : 'bg-white/30'
          }`}></div>
        </div>
      )}

      {/* Background Gradient (fallback) */}
      {!activeHero.backgroundImageUrl && (
        <div className={`absolute inset-0 ${
          activeHero.theme === 'dark' 
            ? 'bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900'
            : 'bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200'
        }`}></div>
      )}

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className={`${activeHero.theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            {activeHero.subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`text-lg font-medium mb-4 ${
                  activeHero.theme === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
                }`}
              >
                {activeHero.subtitle}
              </motion.p>
            )}
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              {activeHero.title}
            </motion.h1>
            
            {activeHero.description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className={`text-lg md:text-xl mb-8 leading-relaxed ${
                  activeHero.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                {activeHero.description}
              </motion.p>
            )}
            
            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              {activeHero.primaryButtonText && (
                <Link
                  href={activeHero.primaryButtonUrl || '/products'}
                  className="group bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  {activeHero.primaryButtonText}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
              
              {activeHero.secondaryButtonText && (
                <Link
                  href={activeHero.secondaryButtonUrl || '/about'}
                  className={`group px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 border-2 ${
                    activeHero.theme === 'dark'
                      ? 'border-white text-white hover:bg-white hover:text-gray-900'
                      : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                  }`}
                >
                  <Play className="w-5 h-5" />
                  {activeHero.secondaryButtonText}
                </Link>
              )}
            </motion.div>
          </motion.div>

          {/* Features or Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              <FeatureCard
                icon={<Shield className="w-8 h-8" />}
                title="Güvenli Ödeme"
                description="256-bit SSL şifreleme"
                theme={activeHero.theme}
              />
              <FeatureCard
                icon={<Truck className="w-8 h-8" />}
                title="Hızlı Kargo"
                description="24 saat içinde"
                theme={activeHero.theme}
              />
              <FeatureCard
                icon={<RotateCcw className="w-8 h-8" />}
                title="Kolay İade"
                description="30 gün garanti"
                theme={activeHero.theme}
              />
              <FeatureCard
                icon={<Headphones className="w-8 h-8" />}
                title="7/24 Destek"
                description="Her zaman yanınızda"
                theme={activeHero.theme}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Feature Card Component
function FeatureCard({ 
  icon, 
  title, 
  description, 
  theme 
}: { 
  icon: React.ReactNode
  title: string
  description: string
  theme: 'light' | 'dark'
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`p-6 rounded-xl backdrop-blur-sm border ${
        theme === 'dark'
          ? 'bg-white/10 border-white/20 text-white'
          : 'bg-white/80 border-gray-200 text-gray-900'
      } shadow-lg hover:shadow-xl transition-all duration-300`}
    >
      <div className={`mb-3 ${
        theme === 'dark' ? 'text-emerald-300' : 'text-emerald-600'
      }`}>
        {icon}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className={`text-sm ${
        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
      }`}>{description}</p>
    </motion.div>
  )
}

// Default fallback hero section
function DefaultHeroSection() {
  return (
    <section className="relative min-h-[600px] bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg font-medium text-emerald-300 mb-4"
            >
              Modern E-Ticaret Çözümü
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Alışverişin
              <span className="text-emerald-300"> Geleceği</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
            >
              Teknoloji ve inovasyonun buluştuğu noktada, size özel alışveriş deneyimi sunuyoruz.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/products"
                className="group bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Alışverişe Başla
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="/about"
                className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Play className="w-5 h-5" />
                Daha Fazla Bilgi
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              <FeatureCard
                icon={<Shield className="w-8 h-8" />}
                title="Güvenli Ödeme"
                description="256-bit SSL şifreleme"
                theme="dark"
              />
              <FeatureCard
                icon={<Truck className="w-8 h-8" />}
                title="Hızlı Kargo"
                description="24 saat içinde"
                theme="dark"
              />
              <FeatureCard
                icon={<RotateCcw className="w-8 h-8" />}
                title="Kolay İade"
                description="30 gün garanti"
                theme="dark"
              />
              <FeatureCard
                icon={<Headphones className="w-8 h-8" />}
                title="7/24 Destek"
                description="Her zaman yanınızda"
                theme="dark"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
