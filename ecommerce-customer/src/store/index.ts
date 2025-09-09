import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product, AuthUser, WishlistItem } from '@/types'

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  getItemCount: () => number
  getTotal: () => number
}

interface AuthStore {
  user: AuthUser | null
  isLoading: boolean
  login: (user: AuthUser) => void
  logout: () => void
  updateUser: (userData: Partial<AuthUser>) => void
}

interface UIStore {
  isMobileMenuOpen: boolean
  isSearchOpen: boolean
  searchQuery: string
  toggleMobileMenu: () => void
  toggleSearch: () => void
  setSearchQuery: (query: string) => void
  closeMobileMenu: () => void
  closeSearch: () => void
}

interface WishlistStore {
  items: number[] // Sadece product ID'lerini saklayalım
  isLoading: boolean
  addItem: (productId: number) => void
  removeItem: (productId: number) => void
  setItems: (items: number[]) => void
  isInWishlist: (productId: number) => boolean
  getItemCount: () => number
  requireAuth: () => boolean
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product: Product, quantity = 1) => {
        const items = get().items
        const existingItem = items.find(item => item.productId === product.id)
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity, subtotal: (item.quantity + quantity) * item.price }
                : item
            )
          })
        } else {
          const newItem: CartItem = {
            id: Date.now(), // Simple ID generation
            productId: product.id,
            productName: product.name,
            productImage: product.imageUrl,
            price: product.price,
            quantity,
            subtotal: product.price * quantity,
          }
          set({ items: [...items, newItem] })
        }
      },
      
      removeItem: (productId: number) => {
        set({ items: get().items.filter(item => item.productId !== productId) })
      },
      
      updateQuantity: (productId: number, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        
        set({
          items: get().items.map(item =>
            item.productId === productId
              ? { ...item, quantity, subtotal: quantity * item.price }
              : item
          )
        })
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set({ isOpen: !get().isOpen }),
      
      getItemCount: () => get().items.reduce((total, item) => total + item.quantity, 0),
      
      getTotal: () => get().items.reduce((total, item) => total + item.subtotal, 0),
    }),
    {
      name: 'cart-store',
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      
      login: (user: AuthUser) => {
        set({ user, isLoading: false })
        // Store token in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', user.token)
        }
      },
      
      logout: () => {
        set({ user: null, isLoading: false })
        // Clear token from localStorage
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token')
        }
      },
      
      updateUser: (userData: Partial<AuthUser>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null
        }))
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({ user: state.user }),
    }
  )
)

export const useUIStore = create<UIStore>((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  searchQuery: '',
  
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  closeSearch: () => set({ isSearchOpen: false, searchQuery: '' }),
}))

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,
      
      addItem: (productId: number) => {
        // Check if user is authenticated
        const authStore = useAuthStore.getState()
        if (!authStore.user) {
          // Redirect to login with wishlist redirect
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/login?redirect=/wishlist'
          }
          return
        }
        
        const items = get().items
        if (!items.includes(productId)) {
          set({ items: [...items, productId] })
        }
      },
      
      removeItem: (productId: number) => {
        set({ items: get().items.filter(item => item !== productId) })
      },
      
      setItems: (items: number[]) => {
        set({ items })
      },
      
      isInWishlist: (productId: number) => {
        return get().items.includes(productId)
      },
      
      getItemCount: () => get().items.length,
      
      requireAuth: () => {
        const authStore = useAuthStore.getState()
        return !!authStore.user
      },
    }),
    {
      name: 'wishlist-store',
      partialize: (state) => ({ items: state.items }),
    }
  )
)
