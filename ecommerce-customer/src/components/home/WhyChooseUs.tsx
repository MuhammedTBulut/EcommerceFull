'use client'

import { motion } from 'framer-motion'
import { 
  Truck, 
  Shield, 
  CreditCard, 
  Headphones, 
  RotateCcw, 
  Award,
  Clock,
  Heart,
  Users,
  Package,
  CheckCircle
} from 'lucide-react'
import { useTrustValues, useStatistics, useServices } from '@/hooks/useSiteSettings'

export function WhyChooseUs() {
  const { data: trustValues, isLoading: isLoadingTrust } = useTrustValues()
  const { data: statistics, isLoading: isLoadingStats } = useStatistics()
  const { data: services, isLoading: isLoadingServices } = useServices()

  // Default fallback data
  const defaultFeatures = [
    {
      icon: Truck,
      title: 'Ücretsiz Kargo',
      description: '500 TL ve üzeri siparişlerinizde ücretsiz ve hızlı kargo',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Güvenli Alışveriş',
      description: '256-bit SSL şifreleme ile güvenli ödeme sistemi',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: CreditCard,
      title: 'Kolay Ödeme',
      description: 'Kredi kartı, havale, kapıda ödeme seçenekleri',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Headphones,
      title: '7/24 Destek',
      description: 'Her zaman yanınızda müşteri hizmetleri ekibi',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: RotateCcw,
      title: 'Kolay İade',
      description: '14 gün içerisinde koşulsuz iade garantisi',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Award,
      title: 'Kalite Garantisi',
      description: 'Orijinal ve kaliteli ürün garantisiyle gönül rahatlığı',
      color: 'from-yellow-500 to-yellow-600',
    },
  ]

  // Admin panel'dan gelen trust values ile features oluştur
  const features = trustValues ? [
    {
      icon: Shield,
      title: trustValues.securityTitle,
      description: trustValues.securityDescription,
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Truck,
      title: trustValues.deliveryTitle,
      description: trustValues.deliveryDescription,
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Award,
      title: trustValues.qualityTitle,
      description: trustValues.qualityDescription,
      color: 'from-yellow-500 to-yellow-600',
    },
    ...(services ? [
      {
        icon: Headphones,
        title: services.support247Title,
        description: services.support247Description,
        color: 'from-orange-500 to-orange-600',
      },
      {
        icon: Users,
        title: services.corporateTitle,
        description: services.corporateDescription,
        color: 'from-purple-500 to-purple-600',
      },
      {
        icon: CheckCircle,
        title: services.technicalTitle,
        description: services.technicalDescription,
        color: 'from-red-500 to-red-600',
      },
    ] : [])
  ] : defaultFeatures

  // Admin panel'dan gelen statistics ile stats oluştur  
  const stats = statistics ? [
    {
      icon: Heart,
      number: statistics.happyCustomers,
      label: 'Mutlu Müşteri',
      description: `Memnuniyet oranımız ${statistics.customerSatisfaction}`,
    },
    {
      icon: Clock,
      number: `${statistics.yearsExperience} Yıl`,
      label: 'Tecrübe',
      description: 'Alanında uzman kadro',
    },
    {
      icon: Package,
      number: statistics.deliveredProducts,
      label: 'Teslimat',
      description: 'Başarılı teslimat',
    },
    {
      icon: Shield,
      number: statistics.customerSatisfaction,
      label: 'Güvenli İşlem',
      description: 'SSL sertifikalı sistem',
    },
  ] : [
    {
      icon: Heart,
      number: '50K+',
      label: 'Mutlu Müşteri',
      description: 'Memnuniyet oranımız %98',
    },
    {
      icon: Clock,
      number: '24 Saat',
      label: 'Hızlı Teslimat',
      description: 'Aynı gün kargo seçeneği',
    },
    {
      icon: Award,
      number: '10K+',
      label: 'Kaliteli Ürün',
      description: 'Geniş ürün yelpazesi',
    },
    {
      icon: Shield,
      number: '%100',
      label: 'Güvenli Ödeme',
      description: 'SSL sertifikalı sistem',
    },
  ]
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
          >
            Neden Bizi Tercih Etmelisiniz?
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Müşteri memnuniyeti odaklı hizmet anlayışımız ve güvenilir alışveriş deneyimimizle 
            binlerce müşterimizin tercihi olmanın gururunu yaşıyoruz.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <div className="card text-center hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl" />
          <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-white/20">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="group"
                  >
                    <div className="mb-4">
                      <IconComponent className="w-8 h-8 text-white/80 mx-auto mb-2 group-hover:text-white transition-colors duration-200" />
                      <div className="text-3xl lg:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-200">
                        {stat.number}
                      </div>
                      <div className="text-lg font-semibold text-white/90 mb-1">
                        {stat.label}
                      </div>
                      <div className="text-sm text-white/70">
                        {stat.description}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Testimonial Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl lg:text-3xl font-medium text-gray-700 italic mb-8 leading-relaxed">
              "Alışveriş deneyimim harika! Ürünler kaliteli, kargo hızlı ve müşteri hizmetleri çok ilgili. 
              Kesinlikle tavsiye ederim."
            </blockquote>
            
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Ayşe Yılmaz</div>
                <div className="text-gray-600">Müşterimiz</div>
              </div>
            </div>

            {/* Stars */}
            <div className="flex justify-center space-x-1 mt-6">
              {[...Array(5)].map((_, i) => (
                <motion.svg
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                  className="w-6 h-6 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </motion.svg>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
