import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'
import { LEGAL_NOTE } from '@/lib/site'

export const metadata = pageMeta('Kullanım Koşulları | AKRAN', 'AKRAN kullanım koşulları taslağı.', '/kullanim-kosullari/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Yasal" title="Kullanım Koşulları" />
      <Section className="space-y-4 text-gray-700">
        <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-amber-900 text-sm">{LEGAL_NOTE}</p>
        <p>AKRAN’ı kullanarak doğru bilgi vermeyi ve hizmeti kötüye kullanmamayı kabul edersiniz.</p><p>İşletmeler, panelde girdikleri hizmet, fiyat ve saat bilgilerinden sorumludur.</p><p>Hizmet şu anda ücretsizdir. Ücretli bir paket başlarsa önceden duyurulur.</p><p>Hizmette kesinti veya hata olabilir; sürekli erişim garanti edilmez.</p>
      </Section>
    </Shell>
  )
}
