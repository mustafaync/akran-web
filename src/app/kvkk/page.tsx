import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { LEGAL_NOTE } from '@/lib/site'

export const metadata = pageMeta('KVKK Aydınlatma Metni | AKRAN', 'AKRAN KVKK aydınlatma metni taslağı.', '/kvkk/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Yasal" title="KVKK Aydınlatma Metni" />
      <Section className="space-y-4 text-gray-700">
        <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-amber-900 text-sm">{LEGAL_NOTE}</p>
        <p>Veri sorumlusu bilgileri yayına alınmadan önce bu metne eklenmelidir.</p><p>İşlenen veriler: ad, e-posta, telefon ve randevu bilgileri. Amaç: randevu hizmetinin sunulması.</p><p>Kullanıcılar, 6698 sayılı Kanun kapsamındaki haklarını veri sorumlusuna başvurarak kullanabilir.</p>
      </Section>
    </Shell>
  )
}
