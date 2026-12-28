import Link from 'next/link'
import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { SECTORS } from '@/lib/site'

export const metadata = pageMeta('Sektörler | AKRAN Online Randevu Sistemi', 'Berber, kuaför, güzellik merkezi, oto yıkama ve daha fazlası için AKRAN randevu sistemi.', '/sektorler/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Sektörler" title="Randevuyla çalışan her işletme için" />
      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS.map((s) => (
            <Link key={s.slug} href={`/sektorler/${s.slug}/`} className="rounded-2xl border border-gray-200 p-5 hover:border-lime-400 bg-white">
              <h2 className="font-bold text-lg">{s.name}</h2>
              <p className="text-gray-600 text-sm mt-1">{s.intro}</p>
            </Link>
          ))}
        </div>
      </Section>
    </Shell>
  )
}
