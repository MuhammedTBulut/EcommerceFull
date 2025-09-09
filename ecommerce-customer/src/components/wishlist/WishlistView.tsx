'use client'

import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useWishlistStore } from '@/store'
import { apiClient } from '@/lib/api'
import { Product, WishlistItem, ProductDetail } from '@/types'
import { ProductCard } from '@/components/products/ProductCard'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { Heart, ShoppingCart } from 'lucide-react'

export function WishlistView() {
  const { items: wishlistIds, setItems, removeItem } = useWishlistStore()
  const [wishlistProducts, setWishlistProducts] = useState<ProductDetail[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Backend'den wishlist data'yı çek
  const { data: serverWishlist, isLoading: isServerLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => apiClient.getWishlist(),
    enabled: wishlistIds.length === 0, // Sadece local'de wishlist yoksa server'dan çek
  })

  // Server wishlist'i ile local'i senkronize et
  useEffect(() => {
    if (serverWishlist && wishlistIds.length === 0) {
      const productIds = serverWishlist.map((item: WishlistItem) => item.productId)
      setItems(productIds)
    }
  }, [serverWishlist, setItems, wishlistIds.length])

  // Wishlist product'larını çek
  useEffect(() => {
    const fetchWishlistProducts = async () => {
      if (wishlistIds.length === 0) {
        setWishlistProducts([])
        return
      }

      setIsLoading(true)
      try {
        // Her product için ayrı ayrı API call yapıyoruz
        const productPromises = wishlistIds.map(id => 
          apiClient.getProduct(id).catch(() => null) // Hatalı product'ları ignore et
        )
        
        const products = await Promise.all(productPromises)
        const validProducts = products.filter((p): p is ProductDetail => p !== null)
        setWishlistProducts(validProducts)
      } catch (error) {
        console.error('Wishlist products fetch error:', error)
        setWishlistProducts([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchWishlistProducts()
  }, [wishlistIds])

  const handleRemoveFromWishlist = async (productId: number) => {
    try {
      await apiClient.removeFromWishlist(productId)
      removeItem(productId)
    } catch (error) {
      console.error('Remove from wishlist error:', error)
      // Hata durumunda da local'den çıkar
      removeItem(productId)
    }
  }

  if (isServerLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <Heart className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Wishlist Boş
        </h2>
        <p className="text-gray-600 mb-6">
          Henüz favorilerinize ürün eklemediniz. Beğendiğiniz ürünleri favorilere ekleyerek kolayca takip edebilirsiniz.
        </p>
        <a
          href="/products"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Alışverişe Başla
        </a>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Favorilerim ({wishlistProducts.length})
        </h1>
        <p className="mt-2 text-gray-600">
          Beğendiğiniz ve takip etmek istediğiniz ürünler
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistProducts.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <button
              onClick={() => handleRemoveFromWishlist(product.id)}
              className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors"
              title="Favorilerden Çıkar"
            >
              <Heart className="w-5 h-5 text-red-500 fill-current" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
