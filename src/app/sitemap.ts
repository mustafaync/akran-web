import type { MetadataRoute } from 'next'
import { fetchPublicBusinesses } from '@/lib/public-data'
import { SECTORS, SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

// Sitemap her derlemede güncel işletme listesiyle yeniden üretilir (günlük otomatik derleme vardır).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = ['/', '/ozellikler/', '/nasil-calisir/', '/isletmeler/', '/sektorler/', '/fiyatlandirma/', '/sss/', '/hakkimizda/', '/iletisim/', '/yardim/', '/blog/', '/support/', '/gizlilik/', '/kullanim-kosullari/', '/kvkk/', '/cerez/']
  const biz = await fetchPublicBusinesses()
  const urls = [...fixed, ...SECTORS.map((s) => `/sektorler/${s.slug}/`), ...biz.map((b) => `/isletme/${b.slug}/`)]
  return urls.map((u) => ({ url: `${SITE_URL}${u}` }))
}
