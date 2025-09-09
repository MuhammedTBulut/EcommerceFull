import { WishlistView } from '@/components/wishlist/WishlistView'
import { AuthGuard } from '@/components/auth/AuthGuard'

export default function WishlistPage() {
  return (
    <AuthGuard>
      <WishlistView />
    </AuthGuard>
  )
}

export const metadata = {
  title: 'Favorilerim | E-Commerce',
  description: 'Beğendiğiniz ürünleri favorilerinizde saklayın',
}
