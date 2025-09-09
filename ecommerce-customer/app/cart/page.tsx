import { Metadata } from 'next'
import { ShoppingCartView } from '@/components/cart/ShoppingCartView'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Sepetim',
  description: 'Alışveriş sepetinizi görüntüleyin ve siparişinizi tamamlayın.',
}

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <ShoppingCartView />
      </main>
      <Footer />
    </div>
  )
}
