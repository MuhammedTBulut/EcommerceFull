'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Heart,
  Globe,
  Clock
} from 'lucide-react'
import { useCompanyInfo, useServices } from '@/hooks/useSiteSettings'

const footerLinks = {
  company: [
    { name: 'Hakkımızda', href: '/about' },
    { name: 'Kariyer', href: '/careers' },
    { name: 'Basın', href: '/press' },
    { name: 'İletişim', href: '/contact' },
  ],
  support: [
    { name: 'Yardım Merkezi', href: '/help' },
    { name: 'Sipariş Takibi', href: '/track-order' },
    { name: 'İade & Değişim', href: '/returns' },
    { name: 'Kargo Bilgileri', href: '/shipping' },
  ],
  legal: [
    { name: 'Gizlilik Politikası', href: '/privacy' },
    { name: 'Kullanım Koşulları', href: '/terms' },
    { name: 'Çerez Politikası', href: '/cookies' },
    { name: 'KVKK', href: '/kvkk' },
  ],
  categories: [
    { name: 'Elektronik', href: '/categories/elektronik' },
    { name: 'Giyim', href: '/categories/giyim' },
    { name: 'Ev & Yaşam', href: '/categories/ev-yasam' },
    { name: 'Spor', href: '/categories/spor' },
  ],
}

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
  { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-sky-500' },
  { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-600' },
  { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
]

export function Footer() {
  const { data: companyInfo, isLoading: isLoadingCompany } = useCompanyInfo()
  const { data: services, isLoading: isLoadingServices } = useServices()

  // Default values için fallback
  const company = companyInfo || {
    companyName: 'E-Commerce Store',
    companyDescription: 'Modern teknoloji ile güçlendirilmiş alışveriş deneyimi.',
    phone: '+90 (212) 555 0123',
    email: 'info@ecommerce.com',
    address: 'İstanbul, Türkiye',
    workingHours: 'Hafta içi 09:00-18:00',
    website: 'www.ecommerce.com'
  }
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto container-padding section-padding">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Kampanyalardan haberdar ol!
              </h3>
              <p className="text-gray-400 text-lg">
                En yeni ürünler, özel indirimler ve kampanyalar hakkında ilk sen haberdar ol.
              </p>
            </div>
            <div className="lg:pl-8">
              <form className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder="E-posta adresinizi girin"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn btn-primary btn-lg whitespace-nowrap group"
                >
                  Abone Ol
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto container-padding">
        <div className="py-16 grid lg:grid-cols-5 gap-8">
          {/* Company Info - Admin Panel'dan gelen veriler */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6 group">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl transform group-hover:scale-105 transition-transform duration-200" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{company.companyName?.charAt(0) || 'E'}</span>
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold text-white">{company.companyName}</span>
                <span className="block text-sm text-gray-400 -mt-1">Store</span>
              </div>
            </Link>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              {company.companyDescription || 'Modern teknoloji ile güçlendirilmiş alışveriş deneyimi. Kaliteli ürünler, uygun fiyatlar ve hızlı teslimat ile müşteri memnuniyeti odaklı hizmet anlayışımız.'}
            </p>
            
            <div className="space-y-3 mb-6">
              {company.address && (
                <div className="flex items-center space-x-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <span>{company.address}</span>
                </div>
              )}
              {company.phone && (
                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <span>{company.phone}</span>
                </div>
              )}
              {company.email && (
                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <span>{company.email}</span>
                </div>
              )}
              {company.workingHours && (
                <div className="flex items-center space-x-3 text-gray-400">
                  <Clock className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <span>{company.workingHours}</span>
                </div>
              )}
              {company.website && (
                <div className="flex items-center space-x-3 text-gray-400">
                  <Globe className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <span>{company.website}</span>
                </div>
              )}
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 bg-gray-800 rounded-lg text-gray-400 transition-colors duration-200 ${social.color}`}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Kurumsal</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Section - Admin Panel'dan gelen veriler */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              {services?.support247Title ? 'Hizmetlerimiz' : 'Destek'}
            </h4>
            <ul className="space-y-3">
              {services ? (
                <>
                  {services.support247Title && (
                    <li>
                      <span className="text-gray-400">
                        {services.support247Title}
                      </span>
                    </li>
                  )}
                  {services.corporateTitle && (
                    <li>
                      <span className="text-gray-400">
                        {services.corporateTitle}
                      </span>
                    </li>
                  )}
                  {services.consultingTitle && (
                    <li>
                      <span className="text-gray-400">
                        {services.consultingTitle}
                      </span>
                    </li>
                  )}
                  {services.technicalTitle && (
                    <li>
                      <span className="text-gray-400">
                        {services.technicalTitle}
                      </span>
                    </li>
                  )}
                </>
              ) : (
                footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Kategoriler</h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-gray-400 text-sm">
              <p>&copy; 2024 {company.companyName}. Tüm hakları saklıdır.</p>
              <div className="flex items-center space-x-4">
                {footerLinks.legal.map((link, index) => (
                  <Link 
                    key={link.name}
                    href={link.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>in Turkey</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
