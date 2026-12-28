import type { Metadata } from 'next'
import { LanguageProvider } from '@/lib/language-context'
import { WhatsAppChat } from '@/components/whatsapp-chat'
import { BASE_PATH, SITE_URL } from '@/lib/site'
import './globals.css'

const description = 'AKRAN ile online randevu alın, işletmenizin randevularını yönetin ve müşterilerinize kolay bir rezervasyon deneyimi sunun.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + '/'),
  title: { default: 'AKRAN | Akıllı Kolay Randevu – Online Randevu Sistemi', template: '%s' },
  description,
  keywords: 'AKRAN, AKRAN Randevu, online randevu sistemi, berber randevu sistemi, kuaför randevu sistemi, randevu yönetim sistemi',
  alternates: { canonical: SITE_URL + '/' },
  openGraph: { title: 'AKRAN | Akıllı Kolay Randevu – Online Randevu Sistemi', description, url: SITE_URL + '/', siteName: 'AKRAN', locale: 'tr_TR', type: 'website', images: [SITE_URL + '/images/logo1.png'] },
  icons: { icon: BASE_PATH + '/images/logo1.png', apple: BASE_PATH + '/images/logo1.png' },
}

const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'AKRAN', url: SITE_URL + '/', logo: SITE_URL + '/images/logo1.png' },
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'AKRAN', url: SITE_URL + '/' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'AKRAN', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android', offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider>
          {children}
          <WhatsAppChat />
        </LanguageProvider>
      </body>
    </html>
  )
}
