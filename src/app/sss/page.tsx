import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { FAQ } from '@/lib/site'

export const metadata = pageMeta('Sıkça Sorulan Sorular | AKRAN Online Randevu', 'AKRAN online randevu sistemi hakkında sıkça sorulan sorular ve yanıtları.', '/sss/')

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead kicker="SSS" title="Sıkça Sorulan Sorular" />
      <Section>
        <div className="space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="rounded-2xl border border-gray-200 p-5 bg-white group">
              <summary className="font-bold cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-gray-700">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </Shell>
  )
}
