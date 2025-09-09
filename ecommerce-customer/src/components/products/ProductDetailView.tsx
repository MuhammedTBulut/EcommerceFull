'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, ShoppingCart, Star, Minus, Plus, Share2, Truck, Shield, RotateCcw, MessageCircle, Send, User, ThumbsUp } from 'lucide-react'
import { Product, ProductComment } from '@/types'
import { formatPrice } from '@/lib/utils'
import { useCartStore, useWishlistStore, useAuthStore } from '@/store'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import toast from 'react-hot-toast'

interface ProductDetailViewProps {
  product: Product
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [newRating, setNewRating] = useState(5)
  const [isSubmittingComment, setIsSubmittingComment] = useState(false)
  
  const addToCart = useCartStore((state) => state.addItem)
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  
  const isWishlisted = isInWishlist(product.id)

  const images = [
    product.imageUrl || '/placeholder-product.svg',
    // In a real app, you'd have multiple product images
  ]

  // Fetch comments for this product
  const { data: comments, isLoading: commentsLoading } = useQuery({
    queryKey: ['product-comments', product.id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/productcomments/product/${product.id}`) as { data: ProductComment[] }
        return response.data || []
      } catch (error) {
        return []
      }
    }
  })

  // Submit comment mutation
  const submitCommentMutation = useMutation({
    mutationFn: async (commentData: { content: string; rating: number }) => {
      if (!user) {
        throw new Error('Yorum yapmak için giriş yapmalısınız')
      }
      return apiClient.post('/productcomments', {
        productId: product.id,
        content: commentData.content,
        rating: commentData.rating
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-comments', product.id] })
      setNewComment('')
      setNewRating(5)
      setIsSubmittingComment(false)
      toast.success('Yorumunuz başarıyla eklendi!')
    },
    onError: (error: any) => {
      setIsSubmittingComment(false)
      toast.error(error.message || 'Yorum eklenirken hata oluştu')
    }
  })

  const handleAddToCart = () => {
    addToCart(product, quantity)
    toast.success(`${quantity} adet ürün sepete eklendi!`)
  }

  const handleWishlistToggle = () => {
    if (!user) {
      toast.error('Favorilere eklemek için giriş yapmalısınız')
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login?redirect=' + encodeURIComponent(window.location.pathname)
      }
      return
    }

    if (isWishlisted) {
      removeFromWishlist(product.id)
      toast.success('Favorilerden çıkarıldı')
    } else {
      addToWishlist(product.id)
      toast.success('Favorilere eklendi')
    }
  }

  const handleSubmitComment = async () => {
    if (!user) {
      toast.error('Yorum yapmak için giriş yapmalısınız')
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login?redirect=' + encodeURIComponent(window.location.pathname)
      }
      return
    }

    if (!newComment.trim()) {
      toast.error('Lütfen bir yorum yazın')
      return
    }

    setIsSubmittingComment(true)
    submitCommentMutation.mutate({ content: newComment.trim(), rating: newRating })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Ürün linki kopyalandı!')
    }
  }

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {/* Main Image */}
          <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden">
            <Image
              src={images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {discountPercentage > 0 && (
              <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                %{discountPercentage} İndirim
              </div>
            )}
          </div>

          {/* Thumbnail Images */}
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-emerald-500' : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            
            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating!)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} değerlendirme)
                </span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-emerald-600">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xl text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div>
            {product.stockQuantity && product.stockQuantity > 0 ? (
              <div className="flex items-center gap-2 text-emerald-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-sm font-medium">Stokta ({product.stockQuantity} adet)</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm font-medium">Stokta Yok</span>
              </div>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Adet:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-gray-50 rounded-l-lg"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-gray-50 rounded-r-lg"
                  disabled={!product.stockQuantity || quantity >= product.stockQuantity}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.stockQuantity || product.stockQuantity <= 0}
                className="flex-1 bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 font-medium"
              >
                <ShoppingCart className="w-5 h-5" />
                Sepete Ekle
              </button>
              
              <button
                onClick={handleWishlistToggle}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Heart 
                  className={`w-5 h-5 ${
                    isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
                  }`} 
                />
              </button>
              
              <button
                onClick={handleShare}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="border-t pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="w-5 h-5 text-emerald-600" />
                <span>Ücretsiz Kargo</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Shield className="w-5 h-5 text-emerald-600" />
                <span>Güvenli Ödeme</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <RotateCcw className="w-5 h-5 text-emerald-600" />
                <span>30 Gün İade</span>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Ürün Detayları</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Kategori:</span>
                <span className="font-medium">{product.categoryName}</span>
              </div>
              <div className="flex justify-between">
                <span>Ürün Kodu:</span>
                <span className="font-medium">#{product.id}</span>
              </div>
              {product.stockQuantity && (
                <div className="flex justify-between">
                  <span>Stok Durumu:</span>
                  <span className="font-medium text-emerald-600">Stokta</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Comments Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-16"
      >
        <div className="border-t pt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Değerlendirmeler ve Yorumlar
              {comments && comments.length > 0 && (
                <span className="ml-2 text-lg text-gray-500">({comments.length})</span>
              )}
            </h2>
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {showComments ? 'Gizle' : 'Göster'}
            </button>
          </div>

          <AnimatePresence>
            {showComments && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Add Comment Form */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Yorum Yap</h3>
                  
                  {user ? (
                    <div className="space-y-4">
                      {/* Rating */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Puan verin
                        </label>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setNewRating(star)}
                              className="transition-colors"
                            >
                              <Star
                                className={`w-6 h-6 ${
                                  star <= newRating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300 hover:text-yellow-300'
                                }`}
                              />
                            </button>
                          ))}
                          <span className="ml-2 text-sm text-gray-600">
                            {newRating} / 5
                          </span>
                        </div>
                      </div>

                      {/* Comment */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Yorumunuz
                        </label>
                        <textarea
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Ürün hakkındaki deneyiminizi paylaşın..."
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                        />
                      </div>

                      <button
                        onClick={handleSubmitComment}
                        disabled={isSubmittingComment || !newComment.trim()}
                        className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        {isSubmittingComment ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        {isSubmittingComment ? 'Gönderiliyor...' : 'Yorum Gönder'}
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-600 mb-4">
                        Yorum yapmak için giriş yapmalısınız
                      </p>
                      <button
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            window.location.href = '/auth/login?redirect=' + encodeURIComponent(window.location.pathname)
                          }
                        }}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        Giriş Yap
                      </button>
                    </div>
                  )}
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {commentsLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : comments && comments.length > 0 ? (
                    comments.map((comment, index) => (
                      <motion.div
                        key={comment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {comment.userName || 'Anonim Kullanıcı'}
                              </p>
                              <p className="text-sm text-gray-500">
                                {new Date(comment.createdAt).toLocaleDateString('tr-TR')}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < comment.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{comment.content}</p>
                        
                        {/* Comment actions */}
                        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                          <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                            Faydalı
                          </button>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Henüz yorum yok
                      </h3>
                      <p className="text-gray-600">
                        Bu ürün için ilk yorumu siz yapın!
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
