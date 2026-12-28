'use client'

import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { Advantages, Audience, FaqSection, PricingNote, QrSection, Sectors } from '@/components/home-sections'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'
import { CookieConsent } from '@/components/cookie-consent'
import { LiveChat } from '@/components/live-chat'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Advantages />
      <HowItWorks />
      <Audience />
      <QrSection />
      <Sectors />
      <PricingNote />
      <FaqSection />
      <CTA />
      <Footer />
      <CookieConsent />
      <LiveChat />
    </main>
  )
}
