import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import AccountDashboard from '@/components/account/AccountDashboard'

export const metadata: Metadata = {
  title: 'Hesabım',
  description: 'Profil, siparişler ve favorilerinizin yönetimi.'
}

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <AccountDashboard />
      </main>
      <Footer />
    </div>
  )
}
