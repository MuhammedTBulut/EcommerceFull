import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ecommerceClient } from './api'
import type { 
  Product, 
  Category, 
  Cart, 
  Order,
  AddToCartRequest,
  RegisterRequest,
  LoginRequest,
  OrderCreateRequest,
  ProductCommentCreateRequest
} from './api'

// Products hooks (SEO optimized with proper caching)
export function useProducts(params?: {
  categoryId?: number
  search?: string
  minPrice?: number
  maxPrice?: number
  limit?: number
  offset?: number
  sortBy?: string
  sortOrder?: string
}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => ecommerceClient.products.list(params),
    staleTime: 5 * 60 * 1000, // 5 minutes for performance
    gcTime: 10 * 60 * 1000, // 10 minutes cache
  })
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => ecommerceClient.products.retrieve(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Categories hooks (SEO optimized)
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => ecommerceClient.categories.list(),
    staleTime: 10 * 60 * 1000, // 10 minutes for categories (more stable)
    gcTime: 30 * 60 * 1000, // 30 minutes cache
  })
}

export function useCategory(id: string) {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => ecommerceClient.categories.retrieve(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  })
}

// Category by slug (SEO friendly dynamic route)
export function useCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: ['categorySlug', slug],
    queryFn: () => ecommerceClient.categories.findBySlug(slug),
    enabled: !!slug,
    staleTime: 10 * 60 * 1000,
  })
}

// Cart hooks (real-time updates)
export function useCart(cartId?: string) {
  return useQuery({
    queryKey: ['cart', cartId],
    queryFn: () => cartId ? ecommerceClient.carts.retrieve(cartId) : null,
    enabled: !!cartId,
    staleTime: 30 * 1000, // 30 seconds for cart
  })
}

export function useCreateCart() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => ecommerceClient.carts.create(),
    onSuccess: (data: any) => {
      queryClient.setQueryData(['cart', data.cart.id], data)
    },
  })
}

export function useAddToCart() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ cartId, item }: { cartId: string; item: AddToCartRequest }) =>
      ecommerceClient.carts.addItem(cartId, item),
    onSuccess: (data: any) => {
      queryClient.setQueryData(['cart', data.cart.id], data)
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ cartId, itemId, quantity }: { cartId: string; itemId: string; quantity: number }) =>
      ecommerceClient.carts.updateItem(cartId, itemId, quantity),
    onSuccess: (data: any) => {
      queryClient.setQueryData(['cart', data.cart.id], data)
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

export function useRemoveFromCart() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ cartId, itemId }: { cartId: string; itemId: string }) =>
      ecommerceClient.carts.removeItem(cartId, itemId),
    onSuccess: (data: any) => {
      queryClient.setQueryData(['cart', data.cart.id], data)
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

// Products by category slug
export function useProductsByCategorySlug(slug: string, page = 1, pageSize = 20) {
  return useQuery({
    queryKey: ['productsByCategorySlug', slug, page, pageSize],
    queryFn: () => ecommerceClient.products.byCategorySlug(slug, page, pageSize),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  })
}

// Active promotions list
export function useActivePromotions() {
  return useQuery({
    queryKey: ['promotionsActive'],
    queryFn: () => ecommerceClient.promotions.active(),
    staleTime: 5 * 60 * 1000,
  })
}

// Banners carousel
export function useBanners() {
  return useQuery({
    queryKey: ['banners'],
    queryFn: () => ecommerceClient.banners.list(),
    staleTime: 10 * 60 * 1000,
  })
}

// Consolidated site configuration
export function useSiteConfig() {
  return useQuery({
    queryKey: ['siteConfig'],
    queryFn: () => ecommerceClient.site.config(),
    staleTime: 60 * 60 * 1000, // 1 hour
  })
}

// Recent orders (dashboard/account quick view)
export function useRecentOrders() {
  return useQuery({
    queryKey: ['ordersRecent'],
    queryFn: () => ecommerceClient.orders.recent(),
    staleTime: 60 * 1000,
  })
}

// Product Comments hooks
export function useProductComments(productId: number) {
  return useQuery({
    queryKey: ['productComments', productId],
    queryFn: () => ecommerceClient.productComments.list(productId),
    enabled: !!productId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export function useAddProductComment() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ productId, data }: { productId: number; data: ProductCommentCreateRequest }) =>
      ecommerceClient.productComments.create(productId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['productComments', variables.productId] })
    },
  })
}

// Auth hooks
export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => ecommerceClient.auth.register(data),
  })
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginRequest) => ecommerceClient.auth.login(data),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => ecommerceClient.auth.logout(),
    onSuccess: () => {
      queryClient.clear() // Clear all cached data on logout
    },
  })
}

// Orders hooks
export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => ecommerceClient.orders.list(),
    staleTime: 60 * 1000, // 1 minute
  })
}

export function useOrder(id: number) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => ecommerceClient.orders.getById(id),
    enabled: !!id,
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (data: OrderCreateRequest) => ecommerceClient.orders.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

// Hero Sections hooks
export function useHeroSections() {
  return useQuery({
    queryKey: ['heroSections'],
    queryFn: () => ecommerceClient.heroSections.list(),
    staleTime: 15 * 60 * 1000, // 15 minutes for hero sections
    gcTime: 60 * 60 * 1000, // 1 hour cache
  })
}

export function useFeaturedHero() {
  return useQuery({
    queryKey: ['featuredHero'],
    queryFn: () => ecommerceClient.heroSections.featured(),
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  })
}