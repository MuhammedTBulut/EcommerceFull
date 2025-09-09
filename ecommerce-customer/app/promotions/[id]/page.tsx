import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ecommerceClient } from '@/lib/api'

interface PromotionPageProps { params: { id: string } }

async function getPromotion(id: string) {
  try { return await ecommerceClient.promotions.retrieve(parseInt(id)) } catch { return null }
}

export async function generateMetadata({ params }: PromotionPageProps): Promise<Metadata> {
  const promo = await getPromotion(params.id)
  if (!promo) return { title: 'Kampanya Bulunamadı' }
  return { title: promo.title, description: promo.description }
}

export default async function PromotionDetailPage({ params }: PromotionPageProps) {
  const promo = await getPromotion(params.id)
  if (!promo) {
    return <div className='min-h-screen bg-gray-50'><Header/><main className='container mx-auto px-4 py-20 text-center'>Kampanya bulunamadı.</main><Footer/></div>
  }
  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />
      <main className='container mx-auto px-4 py-12'>
        <div className='max-w-3xl mx-auto'>
          <h1 className='text-4xl font-bold tracking-tight mb-4'>{promo.title}</h1>
          <p className='text-gray-600 mb-6 leading-relaxed'>{promo.description}</p>
          <div className='inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-4 py-1.5 text-sm font-medium mb-10'>%{promo.discountPercent} İndirim</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
