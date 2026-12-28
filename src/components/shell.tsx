import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CookieConsent } from '@/components/cookie-consent'

// Herkese açık içerik sayfaları için ortak iskelet
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <Navbar />
      <div className="pt-16">{children}</div>
      <Footer />
      <CookieConsent />
    </main>
  )
}

export function PageHead({ title, lead, kicker }: { title: string; lead?: string; kicker?: string }) {
  return (
    <header className="bg-[#101010] text-white px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-5xl mx-auto">
        {kicker && <p className="text-sm font-semibold text-[#A3FF12] mb-3">{kicker}</p>}
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">{title}</h1>
        {lead && <p className="mt-5 text-lg text-gray-300 max-w-3xl">{lead}</p>}
      </div>
    </header>
  )
}

export function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${className}`}>{children}</section>
}
