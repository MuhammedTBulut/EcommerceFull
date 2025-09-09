'use client'
import React, { useState } from 'react'
import { useAuthStore } from '@/store'
import { useRecentOrders, useSiteConfig } from '@/lib/hooks'
import { User, Package, Heart, LogOut, Shield, Settings, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function AccountDashboard() {
  const { user, logout } = useAuthStore()
  const { data: recentOrders } = useRecentOrders()
  const { data: site } = useSiteConfig()
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'wishlist' | 'settings'>('overview')

  if (!user) {
    return (
      <div className='py-24 text-center'>
        <User className='w-12 h-12 text-gray-300 mx-auto mb-4' />
        <h2 className='text-xl font-semibold mb-2'>Giriş yapmalısınız</h2>
        <p className='text-gray-600 mb-6'>Hesap bilgilerinizi görmek için giriş yapın.</p>
        <Link href='/auth/login' className='px-6 py-3 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700'>Giriş Yap</Link>
      </div>
    )
  }

  return (
    <div className='grid lg:grid-cols-12 gap-8'>
      <aside className='lg:col-span-3 space-y-6'>
        <div className='bg-white border border-gray-100 rounded-2xl p-6 shadow-sm'>
          <div className='flex items-center gap-4 mb-4'>
            <div className='w-14 h-14 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center'>
              <User className='w-7 h-7 text-emerald-700' />
            </div>
            <div>
              <h3 className='font-semibold text-gray-900'>{user.fullName}</h3>
              <p className='text-sm text-gray-500'>{user.email}</p>
            </div>
          </div>
          <div className='flex flex-wrap gap-2'>
            <button onClick={() => setActiveTab('overview')} className={`px-3 py-1.5 text-xs rounded-full border ${activeTab==='overview' ? 'bg-emerald-600 text-white border-emerald-600' : 'hover:bg-gray-50'}`}>Genel Bakış</button>
            <button onClick={() => setActiveTab('orders')} className={`px-3 py-1.5 text-xs rounded-full border ${activeTab==='orders' ? 'bg-emerald-600 text-white border-emerald-600' : 'hover:bg-gray-50'}`}>Siparişler</button>
            <button onClick={() => setActiveTab('wishlist')} className={`px-3 py-1.5 text-xs rounded-full border ${activeTab==='wishlist' ? 'bg-emerald-600 text-white border-emerald-600' : 'hover:bg-gray-50'}`}>Favoriler</button>
            <button onClick={() => setActiveTab('settings')} className={`px-3 py-1.5 text-xs rounded-full border ${activeTab==='settings' ? 'bg-emerald-600 text-white border-emerald-600' : 'hover:bg-gray-50'}`}>Ayarlar</button>
          </div>
        </div>
        <div className='bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white relative overflow-hidden'>
          <div className='absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl'/>
          <h4 className='font-semibold mb-2'>Güvenli Hesap</h4>
            <p className='text-sm text-gray-300 mb-4'>Verileriniz endüstri standartlarına uygun şekilde korunur.</p>
            <ul className='text-xs space-y-1 text-gray-400'>
              <li className='flex items-center gap-1'><Shield className='w-3 h-3 text-emerald-400'/>Şifreli oturum</li>
              <li className='flex items-center gap-1'><Shield className='w-3 h-3 text-emerald-400'/>JWT token</li>
              <li className='flex items-center gap-1'><Shield className='w-3 h-3 text-emerald-400'/>Rol bazlı erişim</li>
            </ul>
        </div>
        <button onClick={logout} className='w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-sm font-medium'>
          <LogOut className='w-4 h-4'/> Çıkış Yap
        </button>
      </aside>

      <section className='lg:col-span-9 space-y-8'>
        {activeTab==='overview' && (
          <div className='grid md:grid-cols-2 xl:grid-cols-3 gap-6'>
            <div className='bg-white border border-gray-100 rounded-2xl p-5 shadow-sm'>
              <div className='flex items-center gap-3 mb-4'>
                <Package className='w-5 h-5 text-emerald-600'/>
                <h4 className='font-medium'>Son Siparişler</h4>
              </div>
              <div className='space-y-3'>
                {recentOrders && recentOrders.length>0 ? recentOrders.slice(0,5).map((o:any) => (
                  <div key={o.id} className='flex items-center justify-between text-sm'>
                    <span className='text-gray-600'>#{o.id}</span>
                    <span className='text-gray-500'>{new Date(o.createdAt).toLocaleDateString('tr-TR')}</span>
                    <span className='font-medium text-emerald-600'>{o.total?.toFixed(2)} ₺</span>
                  </div>
                )): <p className='text-sm text-gray-500'>Henüz sipariş yok</p>}
              </div>
            </div>
            <div className='bg-white border border-gray-100 rounded-2xl p-5 shadow-sm'>
              <div className='flex items-center gap-3 mb-4'>
                <Heart className='w-5 h-5 text-emerald-600'/>
                <h4 className='font-medium'>Favoriler</h4>
              </div>
              <p className='text-sm text-gray-500'>Favori ürünleriniz yakında burada.</p>
            </div>
            <div className='bg-white border border-gray-100 rounded-2xl p-5 shadow-sm'>
              <div className='flex items-center gap-3 mb-4'>
                <Sparkles className='w-5 h-5 text-emerald-600'/>
                <h4 className='font-medium'>Site İstatistikleri</h4>
              </div>
              <ul className='text-sm text-gray-600 space-y-1'>
                <li>Müşteri: {site?.statistics?.happyCustomers || '-'}+</li>
                <li>Ürün teslim: {site?.statistics?.deliveredProducts || '-'}+</li>
                <li>Memnuniyet: {site?.statistics?.customerSatisfaction || '-'}%</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab==='orders' && (
          <div className='bg-white border border-gray-100 rounded-2xl p-6 shadow-sm'>
            <h3 className='text-lg font-semibold mb-4'>Siparişler</h3>
            <p className='text-sm text-gray-500'>Detaylı sipariş listesi yakında.</p>
          </div>
        )}

        {activeTab==='wishlist' && (
          <div className='bg-white border border-gray-100 rounded-2xl p-6 shadow-sm'>
            <h3 className='text-lg font-semibold mb-4'>Favoriler</h3>
            <p className='text-sm text-gray-500'>Favori ürün listeniz yakında.</p>
          </div>
        )}

        {activeTab==='settings' && (
          <div className='bg-white border border-gray-100 rounded-2xl p-6 shadow-sm'>
            <h3 className='text-lg font-semibold mb-4'>Hesap Ayarları</h3>
            <form className='space-y-4 max-w-lg'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Ad Soyad</label>
                <input defaultValue={user.fullName} className='w-full rounded-lg border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 text-sm'/>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>E-posta</label>
                <input defaultValue={user.email} disabled className='w-full rounded-lg border-gray-300 bg-gray-50 text-gray-600 text-sm'/>
              </div>
              <div className='flex gap-3 pt-2'>
                <button type='button' className='px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700'>Kaydet</button>
                <button type='button' className='px-4 py-2 rounded-lg border text-sm hover:bg-gray-50'>Şifre Değiştir</button>
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  )
}
