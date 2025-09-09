import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Kampanyalar',
  description: 'Güncel kampanya ve indirimlerimizi kaçırmayın. En iyi fırsatlar burada!',
}

export default function PromotionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Kampanyalar</h1>
          <p className="text-gray-600">
            Güncel kampanya ve indirimlerimizi kaçırmayın!
          </p>
        </div>
        
        <PromotionsGrid />
      </main>
      <Footer />
    </div>
  )
}

function PromotionsGrid() {
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Kampanyalar Yükleniyor...</h2>
      <p className="text-gray-600">Kampanyalar yakında eklenecek.</p>
    </div>
  )
}
