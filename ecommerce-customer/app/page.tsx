import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { CategoryShowcase } from '@/components/home/CategoryShowcase'
import { PromotionsSection } from '@/components/home/PromotionsSection'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { Newsletter } from '@/components/home/Newsletter'
import BannersCarousel from '@/components/home/BannersCarousel'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ana Sayfa',
  description: 'Modern ve güvenli alışveriş deneyimi için doğru adres. En kaliteli ürünler, en uygun fiyatlar ve hızlı teslimat.',
  keywords: ['online alışveriş', 'e-ticaret', 'kaliteli ürünler', 'hızlı kargo', 'güvenli ödeme'],
  openGraph: {
    title: 'E-Commerce Store - Modern Alışveriş Deneyimi',
    description: 'Modern ve güvenli alışveriş deneyimi için doğru adres.',
    images: ['/images/og-home.jpg'],
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <HeroSection />
        <div className="container mx-auto px-4">
          <BannersCarousel />
        </div>
        <CategoryShowcase />
        <FeaturedProducts />
        <PromotionsSection />
        <WhyChooseUs />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
