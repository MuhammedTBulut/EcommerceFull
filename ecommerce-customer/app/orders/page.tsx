import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import OrdersView from '@/components/orders/OrdersView'

export const metadata: Metadata = {
  title: 'Siparişlerim',
  description: 'Geçmiş siparişlerinizi görüntüleyin ve durumlarını takip edin.'
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <OrdersView />
      </main>
      <Footer />
    </div>
  )
}
