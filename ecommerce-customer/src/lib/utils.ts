import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(price)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '') // remove invalid chars
    .replace(/\s+/g, '-') // collapse whitespace and replace by -
    .replace(/-+/g, '-') // collapse dashes
    .replace(/^-+/, '') // trim - from start of text
    .replace(/-+$/, '') // trim - from end of text
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

export function generateSEOTitle(title: string, siteName: string = 'E-Commerce'): string {
  return `${title} | ${siteName}`
}

export function generateSEODescription(description: string, maxLength: number = 160): string {
  return truncate(description, maxLength)
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

export function getImageUrl(url?: string, fallback: string = '/images/placeholder.jpg'): string {
  if (!url) return fallback
  if (url.startsWith('http')) return url
  return `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5095'}${url}`
}

export function generateImageSrcSet(baseUrl: string, sizes: number[] = [400, 800, 1200]): string {
  return sizes
    .map(size => `${baseUrl}?w=${size} ${size}w`)
    .join(', ')
}

export function calculateDiscountedPrice(originalPrice: number, discountPercentage: number): number {
  return originalPrice * (1 - discountPercentage / 100)
}

export function getDiscountAmount(originalPrice: number, discountPercentage: number): number {
  return originalPrice * (discountPercentage / 100)
}

export function generateMetadata(options: {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
}) {
  const { title, description, keywords, image, url } = options
  
  return {
    title: generateSEOTitle(title),
    description: generateSEODescription(description),
    keywords: keywords?.join(', '),
    openGraph: {
      title,
      description,
      images: image ? [{ url: image }] : [],
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : [],
    },
  }
}
