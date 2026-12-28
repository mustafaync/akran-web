import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { LEGAL_NOTE } from '@/lib/site'

export const metadata = pageMeta('Çerez Politikası | AKRAN', 'AKRAN çerez politikası taslağı.', '/cerez/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Yasal" title="Çerez Politikası" />
      <Section className="space-y-4 text-gray-700">
        <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-amber-900 text-sm">{LEGAL_NOTE}</p>
        <p>Site, oturumu sürdürmek ve tercihlerinizi hatırlamak için tarayıcı depolamasını kullanır.</p><p>Analiz veya reklam çerezi kullanılmamaktadır. Böyle bir araç eklenirse izin istenecektir.</p>
      </Section>
    </Shell>
  )
}
