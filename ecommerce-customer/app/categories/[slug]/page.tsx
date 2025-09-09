import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { use } from 'react'
import CategoryProducts from '@/components/products/CategoryProducts'
import { ecommerceClient, slugify } from '@/lib/api'

interface CategoryPageProps {
  params: { slug: string }
  searchParams: { page?: string }
}

async function getData(slug: string, page: number) {
  const categories = await ecommerceClient.categories.list()
  const match: any = (categories as any[]).find(c => slugify(c.name) === slug)
  if (!match) return { category: null, products: [] }
  const products = await ecommerceClient.products.byCategory(match.id, page, 24)
  return { category: match, products }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  return {
    title: `${params.slug.replace(/-/g,' ')} kategorisi`,
    description: `${params.slug.replace(/-/g,' ')} kategorisindeki ürünleri keşfedin.`
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1
  const { category, products } = await getData(params.slug, page)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <CategoryProducts category={category} products={products} page={page} />
      </main>
      <Footer />
    </div>
  )
}
