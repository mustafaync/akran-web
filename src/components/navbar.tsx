'use client'

import { useLanguage } from '@/lib/language-context'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AUTH_EVENT, getCurrentUser, prepareAccounts } from '@/lib/auth'
import { NAV } from '@/lib/site'
import logo from '../../public/images/logo1.png'

const ANCHORS = [
  { id: 'nasil', label: 'Nasıl çalışır?' },
  { id: 'yonetim', label: 'Yönetim' },
  { id: 'qr', label: 'QR kod' },
  { id: 'sektorler', label: 'Sektörler' },
  { id: 'neden', label: 'Neden AKRAN?' },
  { id: 'sss', label: 'SSS' },
]

export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === ''
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const { language, setLanguage, t } = useLanguage()
  const [loggedIn, setLoggedIn] = useState(false)
  const [menu, setMenu] = useState(false)

  // Giriş yapılmışsa butonda "Hesabım" yazar
  useEffect(() => {
    const refresh = () => setLoggedIn(getCurrentUser() !== null)
    prepareAccounts().then(refresh)
    window.addEventListener(AUTH_EVENT, refresh)
    return () => window.removeEventListener(AUTH_EVENT, refresh)
  }, [])

  // Menü kaydırınca küçülür
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Ana sayfada hangi bölümde olunduğunu işaretler
  useEffect(() => {
    if (!isHome) return
    const els = ANCHORS.map((a) => document.getElementById(a.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    const top = () => { if (window.scrollY < 200) setActiveId('') }
    window.addEventListener('scroll', top, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', top) }
  }, [isHome])

  // Ana sayfa içi bağlantılar: ilgili bölüme yumuşakça kayar
  const go = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', '#' + id)
    setMenu(false)
  }

  const links = isHome
    ? [...ANCHORS.map((a) => ({ href: '#' + a.id, label: a.label, id: a.id })), { href: '/isletmeler/', label: 'İşletmeler', id: '' }]
    : NAV.map((n) => ({ ...n, id: '' }))

  return (
    <nav className={`fixed top-0 w-full backdrop-blur-xl z-50 transition-all duration-300 ${menu ? 'bg-white' : !isHome ? 'bg-white/90 border-b border-gray-100' : scrolled ? 'bg-white/80 shadow-[0_1px_0_rgba(0,0,0,.06),0_8px_30px_-12px_rgba(0,0,0,.12)]' : 'bg-white/50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-[4.5rem]'}`}>
          {/* Logo and Branding */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition min-w-0">
            <Image 
              src={logo} 
              alt="AKRAN Logo" 
              width={40} 
              height={40}
              className="h-9 sm:h-10 w-auto"
              priority
            />
            <div className="hidden sm:flex items-center gap-0 font-black text-base sm:text-lg">
              <span className="text-black">Akran</span>
              <span className="text-lime-400">Randevu</span>
            </div>
          </Link>

          {/* Menu Items */}
          <div className={`hidden lg:flex items-center ${isHome ? 'gap-6' : 'gap-5'} text-sm`}>
            {links.map((n) => (
              <Link key={n.href} href={n.href} onClick={n.id ? (e) => go(e, n.id) : undefined} className={`group relative py-1 font-medium transition-colors ${activeId && n.id === activeId ? 'text-black' : 'text-gray-600 hover:text-black'}`}>
                {n.label}
                <span aria-hidden className={`absolute left-0 -bottom-0.5 h-[3px] w-full origin-left rounded-full bg-[#A3FF12] transition-transform duration-300 ${activeId && n.id === activeId ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            ))}
          </div>

          {/* Language Switcher and Login */}
          <div className="flex items-center gap-0.5 sm:gap-4 flex-shrink-0">
            <Link
              href={loggedIn ? '/panel/' : '/login/'}
              className="px-2.5 sm:px-4 py-1.5 rounded-lg bg-black text-white text-sm sm:text-base font-semibold hover:bg-lime-400 hover:text-black transition whitespace-nowrap"
            >
              {loggedIn ? t('nav.account') : t('nav.login')}
            </Link>
            {!loggedIn && (
              <Link
                href="/login/#kayit"
                className="hidden md:inline-block px-4 py-1.5 rounded-lg bg-lime-400 text-black font-semibold hover:bg-lime-300 transition whitespace-nowrap"
              >
                {t('nav.register')}
              </Link>
            )}
            <button onClick={() => setMenu(!menu)} aria-label="Menü" aria-expanded={menu} className="lg:hidden px-1.5 py-1 text-2xl leading-none">{menu ? '✕' : '☰'}</button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-1.5 sm:px-3 py-1 text-sm sm:text-base rounded-lg transition ${
                language === 'en'
                  ? 'hidden sm:inline-block bg-lime-400 text-black font-bold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('tr')}
              className={`px-1.5 sm:px-3 py-1 text-sm sm:text-base rounded-lg transition ${
                language === 'tr'
                  ? 'hidden sm:inline-block bg-lime-400 text-black font-bold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              TR
            </button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden pb-4 grid gap-1 border-t border-gray-100 pt-2 max-h-[75svh] overflow-y-auto">
            {links.map((n) => <Link key={n.href} href={n.href} onClick={n.id ? (e) => go(e, n.id) : () => setMenu(false)} className={`px-2 py-2 rounded-lg font-medium hover:bg-gray-50 ${activeId && n.id === activeId ? 'bg-[#A3FF12]/30 text-black' : 'text-gray-800'}`}>{n.label}</Link>)}
            {isHome && NAV.filter((n) => !['/', '/isletmeler/'].includes(n.href)).map((n) => <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="px-2 py-2 rounded-lg text-gray-500 hover:bg-gray-50">{n.label}</Link>)}
            {!loggedIn && <Link href="/login/#kayit" onClick={() => setMenu(false)} className="px-2 py-2 rounded-lg bg-lime-400 font-semibold text-center">Ücretsiz Başla</Link>}
          </div>
        )}
      </div>
    </nav>
  )
}
