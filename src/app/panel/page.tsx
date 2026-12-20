'use client'

// AKRAN web paneli: giriş yapan kullanıcının rolüne göre müşteri veya işletme ekranlarını gösterir
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { BusinessBrowser, MyAppointments } from '@/components/panel/customer'
import { BusinessAppointments, BusinessCalendar, BusinessEmployees, BusinessHours, BusinessInfo, BusinessServices } from '@/components/panel/business'
import { AdminPanel } from '@/components/panel/admin'
import { btnDanger, btnOutline, btnPrimary, Card, inputClass, useL } from '@/components/panel/ui'
import { BusinessOverview, CustomerOverview, NotificationsView } from '@/components/panel/overview'
import { deleteAccount, getCurrentUser, logout, prepareAccounts, PublicUser, updateProfile } from '@/lib/auth'
import { anonymizeCustomer, Business, getBusiness, getNotifications, initializeData, resetData } from '@/lib/store'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useEffect, useState } from 'react'

type Tab = 'overview' | 'browse' | 'mine' | 'incoming' | 'calendar' | 'services' | 'employees' | 'info' | 'hours' | 'admin' | 'notifications' | 'profile'

export default function PanelPage() {
  const { L } = useL()
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [user, setUser] = useState<PublicUser | null>(null)
  const [business, setBusiness] = useState<Business | null>(null)
  const [tab, setTab] = useState<Tab>('overview')
  const [refresh, setRefresh] = useState(0)
  const [unread, setUnread] = useState(0)

  useEffect(() => {
    prepareAccounts().then(() => {
      initializeData()
      const u = getCurrentUser()
      setUser(u)
      if (u?.role === 'admin') setTab('admin')
      // Sohbet asistanından gelen bağlantılar: /panel/#randevu-al, /panel/#randevularim
      if (u?.role === 'customer' && window.location.hash === '#randevu-al') setTab('browse')
      if (u?.role === 'customer' && window.location.hash === '#randevularim') setTab('mine')
      if (u?.role === 'business' && u.businessId) {
        setBusiness(getBusiness(u.businessId))
      }
      if (u) setUnread(getNotifications(u).filter((n) => !n.read).length)
      setReady(true)
    })
  }, [])

  // Sekme değişince okunmamış bildirim sayısını güncelle
  const open = (t: Tab) => {
    setTab(t)
    if (user) setUnread(getNotifications(user).filter((n) => !n.read).length)
  }

  const reloadBusiness = () => {
    if (user?.businessId) setBusiness(getBusiness(user.businessId))
  }

  const handleLogout = () => {
    logout()
    router.push('/login/')
  }

  const tabs: Array<{ id: Tab; label: string; icon: string }> =
    user?.role === 'admin'
      ? [
          { id: 'admin', label: L('Yönetim', 'Admin'), icon: '🛠️' },
          { id: 'profile', label: L('Profil', 'Profile'), icon: '👤' },
        ]
      : user?.role === 'business'
      ? [
          { id: 'overview', label: L('Genel Bakış', 'Overview'), icon: '📊' },
          { id: 'incoming', label: L('Randevular', 'Appointments'), icon: '📋' },
          { id: 'calendar', label: L('Takvim', 'Calendar'), icon: '📅' },
          { id: 'services', label: L('Hizmetler', 'Services'), icon: '✂️' },
          { id: 'employees', label: L('Çalışanlar', 'Employees'), icon: '👥' },
          { id: 'hours', label: L('Saatler', 'Hours'), icon: '🕒' },
          { id: 'info', label: L('İşletme', 'Business'), icon: '🏪' },
          { id: 'notifications', label: L('Bildirimler', 'Notifications'), icon: '🔔' },
          { id: 'profile', label: L('Profil', 'Profile'), icon: '👤' },
        ]
      : [
          { id: 'overview', label: L('Genel Bakış', 'Overview'), icon: '📊' },
          { id: 'browse', label: L('İşletmeler', 'Businesses'), icon: '🏪' },
          { id: 'mine', label: L('Randevularım', 'My Appointments'), icon: '📅' },
          { id: 'notifications', label: L('Bildirimler', 'Notifications'), icon: '🔔' },
          { id: 'profile', label: L('Profil', 'Profile'), icon: '👤' },
        ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {!ready ? null : !user ? (
            <Card className="max-w-md mx-auto text-center">
              <p className="text-lg font-semibold text-gray-900 mb-2">{L('Panele erişmek için giriş yapın.', 'Please sign in to access the panel.')}</p>
              <Link href="/login/" className={`${btnPrimary} inline-block`}>{L('Giriş Yap', 'Sign In')}</Link>
            </Card>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Menü: büyük ekranda solda, küçük ekranda üstte */}
              <aside className="lg:w-56 flex-shrink-0">
                <Card className="p-3 lg:sticky lg:top-24">
                  <p className="px-3 pt-1 pb-3 text-sm text-gray-500 hidden lg:block">
                    {user.role === 'business' ? business?.name : user.role === 'admin' ? L('Yönetici paneli', 'Admin panel') : L('Müşteri paneli', 'Customer panel')}
                  </p>
                  <nav className="flex flex-wrap lg:flex-col gap-1" aria-label={L('Panel menüsü', 'Panel menu')}>
                    {tabs.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => open(t.id)}
                        aria-current={tab === t.id ? 'page' : undefined}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition text-left ${
                          tab === t.id ? 'bg-akran-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span aria-hidden>{t.icon}</span> {t.label}
                        {t.id === 'notifications' && unread > 0 && (
                          <span className="ml-auto bg-lime-400 text-black text-xs font-bold rounded-full px-2 py-0.5">{unread}</span>
                        )}
                      </button>
                    ))}
                  </nav>
                </Card>
              </aside>
              <section className="flex-1 min-w-0" key={refresh}>
                {/* Üst bilgi çubuğu */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-black text-white rounded-xl px-5 py-3 mb-6">
                  <div className="min-w-0">
                    <p className="font-bold truncate">{user.name}</p>
                    <p className="text-xs text-lime-300">{user.role === 'business' ? `${L('İşletme', 'Business')} · ${business?.name || ''}` : user.role === 'admin' ? L('Sistem Yöneticisi', 'Administrator') : L('Müşteri', 'Customer')}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => open('notifications')} className="relative px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition" aria-label={L('Bildirimler', 'Notifications')}>
                      🔔{unread > 0 && <span className="absolute -top-1 -right-1 bg-lime-400 text-black text-xs font-bold rounded-full px-1.5">{unread}</span>}
                    </button>
                    <button onClick={handleLogout} className="px-3 py-1.5 rounded-lg bg-lime-400 text-black font-semibold hover:bg-lime-300 transition">{L('Çıkış', 'Sign out')}</button>
                  </div>
                </div>
                {tab === 'admin' && user.role === 'admin' && <AdminPanel />}
                {business && tab === 'employees' && <BusinessEmployees business={business} onSaved={reloadBusiness} />}
                {business && tab === 'info' && <BusinessInfo business={business} onSaved={reloadBusiness} />}
                {tab === 'overview' && user.role === 'customer' && <CustomerOverview user={user} go={open} />}
                {tab === 'overview' && business && <BusinessOverview user={user} business={business} go={open} />}
                {tab === 'notifications' && <NotificationsView user={user} onRead={() => setUnread(0)} />}
                {tab === 'browse' && <BusinessBrowser user={user} onBooked={() => open('mine')} />}
                {tab === 'mine' && <MyAppointments user={user} />}
                {business && tab === 'incoming' && <BusinessAppointments business={business} />}
                {business && tab === 'calendar' && <BusinessCalendar business={business} />}
                {business && tab === 'services' && <BusinessServices business={business} />}
                {business && tab === 'hours' && <BusinessHours business={business} onSaved={reloadBusiness} />}
                {tab === 'profile' && (
                  <Profile
                    user={user}
                    onSaved={setUser}
                    onLogout={handleLogout}
                    onReset={() => { resetData(); reloadBusiness(); setRefresh((r) => r + 1) }}
                  />
                )}
              </section>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

function Profile({ user, onSaved, onLogout, onReset }: { user: PublicUser; onSaved: (u: PublicUser) => void; onLogout: () => void; onReset: () => void }) {
  const { L } = useL()
  const [name, setName] = useState(user.name)
  const [phone, setPhone] = useState(user.phone)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const save = (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 3) {
      setMessage({ ok: false, text: L('Ad soyad en az 3 karakter olmalı.', 'Full name must be at least 3 characters.') })
      return
    }
    const updated = updateProfile(user.id, { name, phone })
    if (updated) onSaved(updated)
    setMessage({ ok: true, text: L('Profil bilgileriniz güncellendi.', 'Your profile has been updated.') })
  }

  // Müşteri hesabını siler; randevulardaki adı "Silinmiş kullanıcı" yapılır
  const removeAccount = () => {
    if (!window.confirm(L('Hesabınız silinsin mi? Bu işlem geri alınamaz.', 'Delete your account? This cannot be undone.'))) return
    anonymizeCustomer(user.id)
    deleteAccount(user.id)
    onLogout()
  }

  const reset = () => {
    if (!window.confirm(L('Tüm randevu ve hizmet değişiklikleri silinip örnek veriler yeniden yüklensin mi?', 'Delete all changes and reload the sample data?'))) return
    onReset()
    setMessage({ ok: true, text: L('Demo verileri sıfırlandı.', 'Demo data has been reset.') })
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Profil', 'Profile')}</h2>
      <Card className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-akran-600 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
          {user.name.charAt(0).toLocaleUpperCase('tr')}
        </div>
        <div className="min-w-0">
          <p className="text-xl font-bold text-gray-900 break-words">{user.name}</p>
          <p className="text-gray-600 break-all">{user.email}</p>
          <p className="text-sm font-semibold text-akran-600">{user.role === 'business' ? L('İşletme hesabı', 'Business account') : user.role === 'admin' ? L('Yönetici hesabı', 'Admin account') : L('Müşteri hesabı', 'Customer account')}</p>
        </div>
      </Card>
      <form onSubmit={save} noValidate>
        <Card className="space-y-4 mb-4">
          <div>
            <label htmlFor="p-name" className="block text-sm font-semibold text-gray-900 mb-2">{L('Ad Soyad', 'Full Name')}</label>
            <input id="p-name" className={inputClass} value={name} onChange={(e) => { setName(e.target.value); setMessage(null) }} />
          </div>
          <div>
            <label htmlFor="p-phone" className="block text-sm font-semibold text-gray-900 mb-2">{L('Telefon', 'Phone')}</label>
            <input id="p-phone" className={inputClass} value={phone} onChange={(e) => { setPhone(e.target.value); setMessage(null) }} placeholder="05xx xxx xx xx" />
          </div>
          <div>
            <label htmlFor="p-email" className="block text-sm font-semibold text-gray-900 mb-2">{L('E-posta', 'Email')}</label>
            <input id="p-email" className={`${inputClass} bg-gray-100 text-gray-500`} value={user.email} disabled />
          </div>
          {message && (
            <p role="status" className={`text-sm rounded-lg p-3 border ${message.ok ? 'bg-akran-50 border-akran-200 text-akran-800' : 'bg-red-50 border-red-200 text-red-700'}`}>{message.text}</p>
          )}
          <button type="submit" className={`${btnPrimary} w-full py-3`}>{L('Kaydet', 'Save')}</button>
        </Card>
      </form>
      <div className="flex flex-col sm:flex-row gap-3">
        <button className={`${btnOutline} flex-1`} onClick={onLogout}>{L('Çıkış Yap', 'Sign Out')}</button>
        <button className={`${btnDanger} flex-1`} onClick={reset}>{L('Demo verilerini sıfırla', 'Reset demo data')}</button>
      </div>
      {user.role === 'customer' && (
        <button className={`${btnDanger} w-full mt-3`} onClick={removeAccount}>{L('Hesabımı sil', 'Delete my account')}</button>
      )}
      <p className="text-xs text-gray-500 mt-4">
        {L(
          'Not: Projede henüz sunucu olmadığı için veriler yalnızca bu tarayıcıda saklanır; mobil uygulamayla ortak değildir.',
          'Note: The project has no server yet, so data is stored only in this browser and is not shared with the mobile app.'
        )}
      </p>
    </div>
  )
}
