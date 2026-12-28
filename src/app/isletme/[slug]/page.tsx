import { fetchPublicBusinesses } from '@/lib/public-data'
import { pageMeta } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { Profile } from './profile'

export const dynamicParams = false

export async function generateStaticParams() {
  const list = await fetchPublicBusinesses()
  return list.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const b = (await fetchPublicBusinesses()).find((x) => x.slug === params.slug)
  if (!b) return {}
  const place = b.address.split(',').pop()?.trim() || ''
  return pageMeta(`${b.name}${place ? ' – ' + place : ''} Online Randevu | AKRAN`, b.description || `${b.name} için online randevu alın.`, `/isletme/${b.slug}/`)
}

export default async function Page({ params }: { params: { slug: string } }) {
  const b = (await fetchPublicBusinesses()).find((x) => x.slug === params.slug)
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
