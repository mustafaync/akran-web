import { notFound } from 'next/navigation'
import { fetchPublicBusinesses } from '@/lib/public-data'
import { pageMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { Profile } from './profile'

// Yeni yayınlanan işletme sayfaları derleme beklemeden, ilk istekte üretilir; 10 sn'de bir tazelenir.
export const dynamicParams = true
export const revalidate = 10

export async function generateStaticParams() {
  const list = await fetchPublicBusinesses()
  return (list || []).map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const b = (await fetchPublicBusinesses())?.find((x) => x.slug === params.slug)
  if (!b) return { robots: { index: false } }
  const place = b.address.split(',').pop()?.trim() || ''
  return pageMeta(`${b.name}${place ? ' – ' + place : ''} Online Randevu | AKRAN`, b.description || `${b.name} için online randevu alın.`, `/isletme/${b.slug}/`)
}

export default async function Page({ params }: { params: { slug: string } }) {
  const list = await fetchPublicBusinesses()
  // Liste alınabildi ve işletme yoksa gerçek 404; veritabanına ulaşılamadıysa istemci tarafı hata ekranı gösterir
  if (list && !list.some((x) => x.slug === params.slug)) notFound()
  const b = list?.find((x) => x.slug === params.slug)
  const ld = b && {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: b.name,
    description: b.description,
    address: b.address,
    telephone: b.phone,
    url: `${SITE_URL}/isletme/${b.slug}/`,
  }
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <Profile slug={params.slug} />
    </>
  )
}
