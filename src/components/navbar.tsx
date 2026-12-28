'use client'

import { useLanguage } from '@/lib/language-context'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AUTH_EVENT, getCurrentUser, prepareAccounts } from '@/lib/auth'
import { NAV } from '@/lib/site'
import logo from '../../public/images/logo1.png'

export function Navbar() {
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

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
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
          <div className="hidden lg:flex items-center gap-5 text-sm">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-gray-700 hover:text-lime-500 transition font-medium">{n.label}</Link>
            ))}
          </div>

          {/* Language Switcher and Login */}
          <div className="flex items-center gap-1 sm:gap-4 flex-shrink-0">
            <Link
              href={loggedIn ? '/panel/' : '/login/'}
              className="px-3 sm:px-4 py-1.5 rounded-lg bg-black text-white text-sm sm:text-base font-semibold hover:bg-lime-400 hover:text-black transition whitespace-nowrap"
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
            <button onClick={() => setMenu(!menu)} aria-label="Menü" aria-expanded={menu} className="lg:hidden px-2 py-1 text-2xl leading-none">{menu ? '✕' : '☰'}</button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 sm:px-3 py-1 rounded-lg transition ${
                language === 'en'
                  ? 'bg-lime-400 text-black font-bold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('tr')}
              className={`px-2 sm:px-3 py-1 rounded-lg transition ${
                language === 'tr'
                  ? 'bg-lime-400 text-black font-bold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              TR
            </button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden pb-4 grid gap-1 border-t border-gray-100 pt-2">
            {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="px-2 py-2 rounded-lg text-gray-800 font-medium hover:bg-gray-50">{n.label}</Link>)}
            {!loggedIn && <Link href="/login/#kayit" onClick={() => setMenu(false)} className="px-2 py-2 rounded-lg bg-lime-400 font-semibold text-center">Ücretsiz Başla</Link>}
          </div>
        )}
      </div>
    </nav>
  )
}
