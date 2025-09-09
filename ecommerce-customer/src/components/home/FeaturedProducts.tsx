'use client'

import { motion } from 'framer-motion'
import { Star, ShoppingCart, Heart, Eye, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { useCartStore } from '@/store'
import toast from 'react-hot-toast'

export function FeaturedProducts() {
  const { addItem } = useCartStore()
  
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => apiClient.get<Product[]>('/products?page=1&pageSize=8'),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    toast.success(`${product.name} sepete eklendi!`)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-12">
            <div className="loading-shimmer w-64 h-8 mx-auto mb-4 rounded" />
            <div className="loading-shimmer w-96 h-4 mx-auto rounded" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card">
                <div className="loading-shimmer aspect-square rounded-lg mb-4" />
                <div className="loading-shimmer w-3/4 h-4 mb-2 rounded" />
                <div className="loading-shimmer w-1/2 h-4 mb-4 rounded" />
                <div className="loading-shimmer w-full h-10 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gray-50">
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
            Öne Çıkan Ürünler
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            En çok beğenilen ve satın alınan ürünlerimizi keşfedin. Kalite ve uygun fiyat garantisi ile.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {products.slice(0, 8).map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group"
            >
              <div className="card p-0 overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <Link href={`/products/${product.id}`} className="block">
                  <div className="relative aspect-square overflow-hidden">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <ShoppingCart className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-2">
                      <button 
                        className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200"
                        aria-label="Add to wishlist"
                      >
                        <Heart className="w-4 h-4 text-gray-600" />
                      </button>
                      <Link
                        href={`/products/${product.id}`}
                        className="block p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200"
                        aria-label="Quick view"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </Link>
                    </div>

                    {/* Sale Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                        YENİ
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="mb-2">
                      <span className="text-sm text-gray-500 font-medium">
                        {product.categoryName}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2">
                      {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="text-sm text-gray-500 ml-1">(4.2)</span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-gray-900">
                          {formatPrice(product.price)}
                        </span>
                        {/* Original price (if there's a discount) */}
                        {/* <span className="text-sm text-gray-500 line-through">
                          {formatPrice(product.price * 1.2)}
                        </span> */}
                      </div>
                      {product.stockQuantity && product.stockQuantity < 10 && (
                        <span className="text-xs text-orange-600 font-medium">
                          Son {product.stockQuantity} adet!
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="w-full btn btn-primary btn-sm group/btn opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform duration-200" />
                      Sepete Ekle
                    </button>
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Products Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            href="/products"
            className="btn btn-primary btn-lg group"
          >
            Tüm Ürünleri Görüntüle
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
