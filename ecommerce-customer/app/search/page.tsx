import { Metadata } from 'next'
import { SearchResults } from '@/components/search/SearchResults'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

interface SearchPageProps {
  searchParams: {
    q?: string
    category?: string
    sort?: string
    page?: string
  }
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = searchParams.q || ''
  
  return {
    title: query ? `"${query}" için arama sonuçları` : 'Arama',
    description: query 
      ? `"${query}" aramanız için ${query} ürünü ve daha fazlası.`
      : 'Geniş ürün yelpazemizde aradığınızı bulun.',
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <SearchResults searchParams={searchParams} />
      </main>
      <Footer />
    </div>
  )
}
