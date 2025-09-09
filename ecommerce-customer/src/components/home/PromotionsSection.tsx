'use client'

import { motion } from 'framer-motion'
import { Percent, Clock, Gift, Tag, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { PromotionListDTO } from '@/types'
import { useActivePromotions } from '@/hooks/useSiteSettings'

export function PromotionsSection() {
  const { data: promotions = [], isLoading } = useActivePromotions()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  if (isLoading) {
    return (
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-12">
            <div className="loading-shimmer w-64 h-8 mx-auto mb-4 rounded" />
            <div className="loading-shimmer w-96 h-4 mx-auto rounded" />
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="loading-shimmer aspect-[4/3] rounded-xl" />
            <div className="grid gap-4">
              <div className="loading-shimmer h-32 rounded-xl" />
              <div className="loading-shimmer h-32 rounded-xl" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  const activePromotions = promotions.filter(p => p.isActive).slice(0, 3)

  if (activePromotions.length === 0) {
    return (
      <DefaultPromotionsSection />
    )
  }

  const [mainPromotion, ...sidePromotions] = activePromotions

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
          >
            Güncel Kampanyalar
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Kaçırılmayacak fırsatlar! Sınırlı süreli kampanyalarımızdan yararlanın.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Main Promotion */}
          <motion.div variants={itemVariants} className="group">
            <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10 h-full flex flex-col justify-center">
                <div className="flex items-center space-x-2 mb-4">
                  <Percent className="w-6 h-6" />
                  <span className="text-sm font-medium opacity-90">Özel Kampanya</span>
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                  {mainPromotion.title}
                </h3>
                
                <p className="text-lg opacity-90 mb-6 leading-relaxed">
                  Bu kampanyadan yararlanmak için acele edin!
                </p>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <span className="text-2xl font-bold">%{mainPromotion.discountPercent}</span>
                    <span className="text-sm block opacity-90">İndirim</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <span className="text-sm font-bold flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      Sınırlı Süre
                    </span>
                  </div>
                </div>
                
                <Link
                  href="/promotions"
                  className="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 group/btn"
                >
                  Kampanyayı İncele
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
            </div>
          </motion.div>

          {/* Side Promotions */}
          <div className="space-y-4">
            {sidePromotions.map((promotion, index) => (
              <motion.div
                key={promotion.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <div className="relative h-36 rounded-xl overflow-hidden bg-gradient-to-r from-gray-900 to-gray-700 p-6 text-white hover:shadow-xl transition-all duration-300">
                  <div className="relative z-10 h-full flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        {index === 0 ? (
                          <Gift className="w-5 h-5 text-yellow-400" />
                        ) : (
                          <Tag className="w-5 h-5 text-green-400" />
                        )}
                        <span className="text-sm font-medium opacity-90">
                          {index === 0 ? 'Hediye Kampanyası' : 'Özel Fırsat'}
                        </span>
                      </div>
                      
                      <h4 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors duration-200">
                        {promotion.title}
                      </h4>
                      
                      <p className="text-sm opacity-90 line-clamp-2">
                        Sınırlı süre geçerli özel kampanya!
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 mb-2">
                        <span className="text-xl font-bold">%{promotion.discountPercent}</span>
                      </div>
                      <Link
                        href="/promotions"
                        className="text-sm text-yellow-400 hover:text-yellow-300 transition-colors duration-200 flex items-center"
                      >
                        Detay
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </div>
                  </div>
                  
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-2 right-2 w-12 h-12 border-2 border-white rounded-full" />
                    <div className="absolute bottom-2 left-2 w-8 h-8 border-2 border-white rounded-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* View All Promotions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/promotions"
            className="btn btn-outline btn-lg group"
          >
            Tüm Kampanyaları Görüntüle
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function DefaultPromotionsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Özel Kampanyalar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kaçırılmayacak fırsatlar! Sınırlı süreli kampanyalarımızdan yararlanın.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Default Main Promotion */}
          <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden bg-gradient-to-br from-red-500 to-red-700 p-8 text-white">
            <div className="relative z-10 h-full flex flex-col justify-center">
              <div className="flex items-center space-x-2 mb-4">
                <Percent className="w-6 h-6" />
                <span className="text-sm font-medium opacity-90">Yılın Fırsatı</span>
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                Mega İndirim
                <span className="block">Kampanyası</span>
              </h3>
              
              <p className="text-lg opacity-90 mb-6">
                Tüm kategorilerde geçerli büyük indirim fırsatı. Seçili ürünlerde %70'e varan indirimler!
              </p>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-2xl font-bold">%70</span>
                  <span className="text-sm block opacity-90">İndirim</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-sm font-bold flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Sınırlı Süre
                  </span>
                </div>
              </div>
              
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 bg-white text-red-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 group"
              >
                Kampanyayı İncele
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* Default Side Promotions */}
          <div className="space-y-4">
            <div className="relative h-36 rounded-xl overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
              <div className="relative z-10 h-full flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Gift className="w-5 h-5 text-yellow-400" />
                    <span className="text-sm font-medium opacity-90">Ücretsiz Kargo</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2">500 TL ve Üzeri</h4>
                  <p className="text-sm opacity-90">Tüm siparişlerinizde ücretsiz kargo imkanı</p>
                </div>
                <div className="text-right">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-xl font-bold">₺0</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-36 rounded-xl overflow-hidden bg-gradient-to-r from-green-600 to-green-800 p-6 text-white">
              <div className="relative z-10 h-full flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Tag className="w-5 h-5 text-yellow-400" />
                    <span className="text-sm font-medium opacity-90">Yeni Müşteri</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2">İlk Siparişe Özel</h4>
                  <p className="text-sm opacity-90">Yeni üyelere özel %20 indirim kuponu</p>
                </div>
                <div className="text-right">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-xl font-bold">%20</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
