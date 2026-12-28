'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useLanguage } from '@/lib/language-context'
import { getCurrentUser, isValidEmail, login, logout, prepareAccounts, register, PublicUser } from '@/lib/auth'
import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Mode = 'login' | 'register'

const inputClass =
  'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-akran-500'

export default function LoginPage() {
  const { language } = useLanguage()
  const tr = language === 'tr'
  const L = (trText: string, enText: string) => (tr ? trText : enText)

  const router = useRouter()
  const [mode, setMode] = useState<Mode>('login')
  const [user, setUser] = useState<PublicUser | null>(null)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({ name: '', email: '', password: '', passwordAgain: '', phone: '', businessName: '', category: 'Berber', address: '' })
  const [isBusiness, setIsBusiness] = useState(false)

  useEffect(() => {
    prepareAccounts().then(() => setUser(getCurrentUser()))
    // Ana sayfadaki "Kayıt Ol" butonu /login/#kayit adresine gelir
    const syncHash = () => { if (window.location.hash === '#kayit') setMode('register') }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    setReady(true)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setFieldErrors((e) => ({ ...e, [key]: '' }))
    setError('')
  }

  const switchMode = (next: Mode) => {
    setMode(next)
    setError('')
    setFieldErrors({})
  }


  const validate = () => {
    const errors: Record<string, string> = {}
    if (mode === 'register' && form.name.trim().length < 3) {
      errors.name = L('Ad soyad en az 3 karakter olmalı.', 'Full name must be at least 3 characters.')
    }
    if (!isValidEmail(form.email)) {
      errors.email = L('Geçerli bir e-posta girin.', 'Enter a valid email address.')
    }
    if (mode === 'login' && !form.password) {
      errors.password = L('Şifrenizi girin.', 'Enter your password.')
    }
    if (mode === 'register' && isBusiness && form.businessName.trim().length < 2) {
      errors.businessName = L('İşletme adını girin.', 'Enter the business name.')
    }
    if (mode === 'register' && form.password.length < 6) {
      errors.password = L('Şifre en az 6 karakter olmalı.', 'Password must be at least 6 characters.')
    }
    if (mode === 'register' && form.password !== form.passwordAgain) {
      errors.passwordAgain = L('Şifreler aynı değil.', 'Passwords do not match.')
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setBusy(true)
    const result =
      mode === 'login'
        ? await login(form.email, form.password)
        : await register(form.name, form.email, form.password, form.phone, isBusiness ? { name: form.businessName, category: form.category, address: form.address } : undefined)
    setBusy(false)
    if (result === 'invalid') {
      setError(L('E-posta veya şifre hatalı.', 'Email or password is incorrect.'))
    } else if (result === 'disabled') {
      setError(L('Bu hesap pasif durumda. Lütfen yöneticiyle iletişime geçin.', 'This account is disabled. Please contact the administrator.'))
    } else if (result === 'confirmEmail') {
      setError(L('Doğrulama bağlantısı e-posta adresinize gönderildi. Bağlantıya tıkladıktan sonra giriş yapabilirsiniz.', 'A verification link was sent to your email. You can sign in after clicking it.'))
    } else if (result === 'emailTaken') {
      setError(L('Bu e-posta ile kayıtlı bir hesap zaten var.', 'An account with this email already exists.'))
    } else {
      setUser(result)
      setForm({ name: '', email: '', password: '', passwordAgain: '', phone: '', businessName: '', category: 'Berber', address: '' })
      router.push('/panel/') // giriş sonrası web paneline yönlendir
    }
  }

  const handleLogout = async () => {
    await logout()
    setUser(null)
    setMode('login')
  }

  const fieldClass = (key: string) =>
    `${inputClass} ${fieldErrors[key] ? 'border-red-400' : 'border-gray-300'}`

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
            {user ? L('Hesabım', 'My Account') : mode === 'login' ? L('Giriş Yap', 'Sign In') : L('Kayıt Ol', 'Sign Up')}
          </h1>
          <p className="text-xl text-gray-600">
            {L('AKRAN hesabınızla devam edin.', 'Continue with your AKRAN account.')}
          </p>
        </div>
      </section>

      <section className="pb-20 pt-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-md mx-auto">
          {!ready ? null : user ? (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-gray-200" data-testid="account-panel">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-akran-600 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  {user.name.charAt(0).toLocaleUpperCase('tr')}
                </div>
                <div className="min-w-0">
                  <p className="text-xl font-bold text-gray-900 break-words">
                    {L('Hoş geldiniz', 'Welcome')}, {user.name}
                  </p>
                  <p className="text-gray-600 break-all">{user.email}</p>
                  <p className="text-sm font-semibold text-akran-600">
                    {user.role === 'business' ? L('İşletme hesabı', 'Business account') : user.role === 'admin' ? L('Yönetici hesabı', 'Admin account') : L('Müşteri hesabı', 'Customer account')}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                {L(
                  'Randevu alma, iptal etme ve işletme yönetimi için web panelini kullanabilirsiniz. Aynı işlemler mobil uygulamada da vardır.',
                  'You can use the web panel for booking, cancelling and business management. The same features are available in the mobile app.'
                )}
              </p>
              <Link
                href="/panel/"
                className="block w-full text-center bg-gradient-to-r from-akran-500 to-akran-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-akran-500/50 transition mb-3"
              >
                {L('Panele Git', 'Go to Panel')}
              </Link>
              <a
                href="https://mustafaync.github.io/akran-mobil/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-lg font-semibold border border-akran-600 text-akran-700 hover:bg-akran-50 transition mb-3"
              >
                {L('Mobil Uygulamayı Tarayıcıda Aç', 'Open the Mobile App in Browser')}
              </a>
              <button
                onClick={handleLogout}
                className="w-full py-3 rounded-lg font-semibold border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
              >
                {L('Çıkış Yap', 'Sign Out')}
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-gray-200">
              <div className="flex mb-6 border-b border-gray-200">
                {(['login', 'register'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => switchMode(m)}
                    className={`flex-1 py-3 font-semibold border-b-2 transition ${
                      mode === m ? 'border-akran-600 text-akran-600' : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {m === 'login' ? L('Giriş Yap', 'Sign In') : L('Kayıt Ol', 'Sign Up')}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'register' && (
                  <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={L('Hesap türü', 'Account type')}>
                    {[false, true].map((b) => (
                      <button key={String(b)} type="button" role="radio" aria-checked={isBusiness === b} onClick={() => setIsBusiness(b)}
                        className={`px-3 py-2 rounded-lg border font-semibold ${isBusiness === b ? 'border-lime-500 bg-lime-50' : 'border-gray-300'}`}>
                        {b ? L('İşletme hesabı', 'Business') : L('Müşteri hesabı', 'Customer')}
                      </button>
                    ))}
                  </div>
                )}
                {mode === 'register' && (
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                      {L('Ad Soyad', 'Full Name')}
                    </label>
                    <input id="name" type="text" autoComplete="name" value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder={L('Adınız Soyadınız', 'Your full name')} className={fieldClass('name')} />
                    {fieldErrors.name && <p className="text-sm text-red-600 mt-1">{fieldErrors.name}</p>}
                  </div>
                )}
                {mode === 'register' && isBusiness && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="businessName" className="block text-sm font-semibold text-gray-900 mb-2">{L('İşletme adı', 'Business name')}</label>
                      <input id="businessName" type="text" value={form.businessName} onChange={(e) => update('businessName', e.target.value)} className={fieldClass('businessName')} />
                      {fieldErrors.businessName && <p className="text-sm text-red-600 mt-1">{fieldErrors.businessName}</p>}
                    </div>
                    <div>
                      <label htmlFor="category" className="block text-sm font-semibold text-gray-900 mb-2">{L('Kategori', 'Category')}</label>
                      <select id="category" value={form.category} onChange={(e) => update('category', e.target.value)} className={fieldClass('category')}>
                        {['Berber', 'Kuaför', 'Güzellik Salonu', 'Nail Art', 'Spa ve Masaj', 'Oto Yıkama', 'Oto Bakım', 'Spor Eğitmeni', 'Fotoğraf Stüdyosu', 'Danışmanlık', 'Özel Ders'].map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="address" className="block text-sm font-semibold text-gray-900 mb-2">{L('Adres (semt / il)', 'Address')}</label>
                      <input id="address" type="text" value={form.address} onChange={(e) => update('address', e.target.value)} className={fieldClass('address')} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">{L('Telefon', 'Phone')}</label>
                      <input id="phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className={fieldClass('phone')} />
                    </div>
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    {L('E-posta', 'Email')}
                  </label>
                  <input id="email" type="email" autoComplete="email" value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="ornek@mail.com" className={fieldClass('email')} />
                  {fieldErrors.email && <p className="text-sm text-red-600 mt-1">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-900 mb-2">
                    {L('Şifre', 'Password')}
                  </label>
                  <input id="password" type="password" value={form.password}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    onChange={(e) => update('password', e.target.value)}
                    placeholder={mode === 'register' ? L('En az 6 karakter', 'At least 6 characters') : L('Şifreniz', 'Your password')}
                    className={fieldClass('password')} />
                  {fieldErrors.password && <p className="text-sm text-red-600 mt-1">{fieldErrors.password}</p>}
                </div>
                {mode === 'register' && (
                  <div>
                    <label htmlFor="passwordAgain" className="block text-sm font-semibold text-gray-900 mb-2">
                      {L('Şifre (tekrar)', 'Confirm Password')}
                    </label>
                    <input id="passwordAgain" type="password" autoComplete="new-password" value={form.passwordAgain}
                      onChange={(e) => update('passwordAgain', e.target.value)}
                      placeholder={L('Şifrenizi tekrar girin', 'Enter your password again')}
                      className={fieldClass('passwordAgain')} />
                    {fieldErrors.passwordAgain && <p className="text-sm text-red-600 mt-1">{fieldErrors.passwordAgain}</p>}
                  </div>
                )}

                {error && (
                  <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={busy}
                  className="w-full bg-gradient-to-r from-akran-500 to-akran-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-akran-500/50 transition disabled:opacity-60">
                  {busy ? L('Lütfen bekleyin...', 'Please wait...') : mode === 'login' ? L('Giriş Yap', 'Sign In') : L('Kayıt Ol', 'Sign Up')}
                </button>
              </form>


              <p className="text-xs text-gray-500 mt-6 text-center">
                {L(
                  'Not: Hesaplar ortak veritabanında saklanır; aynı hesapla web sitesine ve mobil uygulamaya giriş yapabilirsiniz. Şifreler düz metin olarak saklanmaz.',
                  'Note: Accounts are stored in a shared database; you can sign in to the website and the mobile app with the same account. Passwords are never stored as plain text.'
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
