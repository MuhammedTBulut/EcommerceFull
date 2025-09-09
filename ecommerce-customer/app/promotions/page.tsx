import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import PromotionsList from '@/components/promotions/PromotionsList'

export const metadata: Metadata = {
  title: 'Kampanyalar',
  description: 'Aktif kampanya ve indirimleri keşfedin.'
}

export default function PromotionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <PromotionsList />
      </main>
      <Footer />
    </div>
  )
}
