import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetailView } from '@/components/products/ProductDetailView'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import ProductComments from '@/components/products/comments/ProductComments'

interface ProductPageProps {
  params: {
    id: string
  }
}

// This would typically come from your API
async function getProduct(id: string) {
  try {
    // In a real app, you'd fetch from your API
    // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`)
    // return response.json()
    
    // For now, return a mock product for development
    return {
      id: parseInt(id),
      name: 'Örnek Ürün',
      description: 'Bu bir örnek ürün açıklamasıdır.',
      price: 299.99,
      originalPrice: 399.99,
      categoryId: 1,
      categoryName: 'Elektronik',
      imageUrl: '/placeholder-product.svg',
      stockQuantity: 10,
      rating: 4.5,
      reviewCount: 25,
      isActive: true,
    }
  } catch (error) {
    return null
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.id)
  
  if (!product) {
    return {
      title: 'Ürün Bulunamadı',
    }
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.imageUrl || '/placeholder-product.svg'],
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <ProductDetailView product={product} />
        <div className="container mx-auto px-4 pb-16">
          <ProductComments productId={product.id} />
        </div>
        <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify({
          '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.description,
            sku: product.id,
            offers: {
              '@type': 'Offer',
              priceCurrency: 'TRY',
              price: product.price,
              availability: 'https://schema.org/InStock'
            }
        })}</script>
      </main>
      <Footer />
    </div>
  )
}
