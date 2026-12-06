'use client'

import { useLanguage } from '@/lib/language-context'
import Link from 'next/link'

export function Hero() {
  const { language, t } = useLanguage()

  return (
    <section className="pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        {/* Main Title with Color Accent */}
        <h1 className="text-4xl sm:text-7xl md:text-8xl font-black text-gray-900 mb-8 leading-tight tracking-tight">
          {language === 'en' ? (
            <>
              <span className="text-lime-400">S</span>mart.{' '}
              <span className="text-lime-400">E</span>asy.{' '}
              <br />
              <span className="text-lime-400">A</span>ppointment.{' '}
              <span className="text-lime-400">N</span>ow.{' '}
              <br />
              In Your <span className="text-lime-400">N</span>etwork.
            </>
          ) : (
            <>
              <span className="text-lime-400">A</span>kıllı.{' '}
              <span className="text-lime-400">K</span>olay.{' '}
              <br />
              <span className="text-lime-400">R</span>andevu.{' '}
              <span className="text-lime-400">A</span>rtık.{' '}
              <br />
              <span className="text-lime-400">N</span>{"etwork'ünüzde."}
            </>
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
          {t('hero.subtitle')}
        </p>

        {/* Giriş ve kayıt butonları */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login/" className="px-8 py-3 rounded-xl bg-black text-white font-bold text-lg hover:bg-gray-800 transition">
            {language === 'en' ? 'Sign In' : 'Giriş Yap'}
          </Link>
          <Link href="/login/#kayit" className="px-8 py-3 rounded-xl bg-lime-400 text-black font-bold text-lg hover:bg-lime-300 transition">
            {language === 'en' ? 'Sign Up' : 'Kayıt Ol'}
          </Link>
        </div>
      </div>
    </section>
  )
}
