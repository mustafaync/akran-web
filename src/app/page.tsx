import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Closing, Control, FaqSection, QrSection, Sectors, Story, Why } from '@/components/home-sections'
import { Footer } from '@/components/footer'
import { CookieConsent } from '@/components/cookie-consent'
import { LiveChat } from '@/components/live-chat'
import { MotionRoot } from '@/components/home/motion'

export default function Home() {
  return (
    <MotionRoot>
      <main className="overflow-x-clip">
        <Navbar />
        <Hero />
        <Story />
        <Control />
        <QrSection />
        <Sectors />
        <Why />
        <FaqSection />
        <Closing />
        <Footer />
        <CookieConsent />
        <LiveChat />
      </main>
    </MotionRoot>
  )
}
