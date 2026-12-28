import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { SECTORS } from '@/lib/site'

export const dynamicParams = false
export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }))
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = SECTORS.find((x) => x.slug === params.slug)
  if (!s) return {}
  return pageMeta(`${s.title} | AKRAN`, s.intro, `/sektorler/${s.slug}/`)
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = SECTORS.find((x) => x.slug === params.slug)
  if (!s) notFound()
  return (
    <Shell>
      <PageHead kicker="Sektörler" title={s.title} lead={s.intro} />
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-200 p-6"><h2 className="text-xl font-bold mb-3">Bu sektörde neye ihtiyaç var?</h2><ul className="space-y-2 text-gray-700">{s.needs.map((n) => <li key={n}>• {n}</li>)}</ul></div>
          <div className="rounded-2xl border border-gray-200 p-6"><h2 className="text-xl font-bold mb-3">AKRAN ile nasıl kullanılır?</h2><ul className="space-y-2 text-gray-700">{s.examples.map((n) => <li key={n}>• {n}</li>)}</ul></div>
        </div>
        <div className="mt-8 flex gap-3 flex-wrap">
          <Link href="/login/#kayit" className="px-6 py-3 rounded-xl bg-lime-400 font-bold hover:bg-lime-300">Ücretsiz Başla</Link>
          <Link href="/sektorler/" className="px-6 py-3 rounded-xl border border-gray-300 font-semibold">Tüm sektörler</Link>
        </div>
      </Section>
    </Shell>
  )
}
