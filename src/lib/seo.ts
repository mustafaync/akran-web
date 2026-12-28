import type { Metadata } from 'next'
import { SITE_URL } from './site'

// Sayfaya özel başlık, açıklama, canonical ve Open Graph bilgisi üretir
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'AKRAN', locale: 'tr_TR', type: 'website', images: [`${SITE_URL}/images/logo1.png`] },
  }
}
