import type { Metadata } from 'next'

// Hesap ekranları arama motorlarında dizinlenmez
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
