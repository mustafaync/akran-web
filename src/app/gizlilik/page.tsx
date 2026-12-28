import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { LEGAL_NOTE } from '@/lib/site'

export const metadata = pageMeta('Gizlilik Politikası | AKRAN', 'AKRAN gizlilik politikası taslağı.', '/gizlilik/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Yasal" title="Gizlilik Politikası" />
      <Section className="space-y-4 text-gray-700">
        <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-amber-900 text-sm">{LEGAL_NOTE}</p>
        <p>AKRAN, randevu hizmetini sunmak için ad, e-posta, telefon ve randevu bilgilerini işler.</p><p>Veriler Supabase altyapısında saklanır. Kullanıcılar yalnızca kendi verilerine erişebilir.</p><p>Hesabınızı panelden silebilirsiniz; randevu kayıtlarınızdaki adınız anonimleştirilir.</p><p>Şifreler bu sitede düz metin olarak saklanmaz; kimlik doğrulama Supabase Auth ile yapılır.</p>
      </Section>
    </Shell>
  )
}
