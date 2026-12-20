import type { Metadata } from 'next'
import { LanguageProvider } from '@/lib/language-context'
import { WhatsAppChat } from '@/components/whatsapp-chat'
import './globals.css'

export const metadata: Metadata = {
  title: 'AKRAN – Akıllı Kolay Randevu',
  description: 'AKRAN, randevuyla çalışan işletmeler için akıllı randevu yönetimidir.',
  keywords: 'randevu, rezervasyon, berber, kuaför, AKRAN',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className="bg-white">
        <LanguageProvider>
          {children}
          <WhatsAppChat />
        </LanguageProvider>
      </body>
    </html>
  )
}
