import Link from 'next/link'
import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('Yardım Merkezi | AKRAN', 'AKRAN ile randevu alma, iptal etme ve işletme yönetimi için yardım konuları.', '/yardim/')

const topics = [
  ['Randevu nasıl alınır?', 'Giriş yapın, İşletmeler bölümünden bir işletme seçin, hizmet, çalışan, tarih ve saat belirleyin.'],
  ['Randevu nasıl iptal edilir?', 'Müşteri panelinde Randevularım bölümünden randevunun yanındaki iptal düğmesini kullanın.'],
  ['Kayıt sonrası giriş yapamıyorum', 'E-postanıza gelen doğrulama bağlantısına tıklamanız gerekir. Spam klasörünü de kontrol edin.'],
  ['Hesabımı nasıl silerim?', 'Panelde Profilim bölümünden hesap silme seçeneğini kullanabilirsiniz.'],
  ['İşletme olarak ne yapabilirim?', 'Hizmet, çalışan ve çalışma saatlerini yönetir, randevuları onaylar veya iptal edersiniz.'],
]

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Yardım Merkezi" title="Nasıl yardımcı olabiliriz?" />
      <Section>
        <div className="space-y-4">{topics.map(([q, a]) => <div key={q} className="rounded-2xl border border-gray-200 p-5"><h2 className="font-bold">{q}</h2><p className="text-gray-700 mt-1">{a}</p></div>)}</div>
        <p className="mt-8 text-gray-600">Cevabı bulamadıysanız <Link className="underline" href="/sss/">SSS</Link> veya <Link className="underline" href="/iletisim/">İletişim</Link> sayfasına bakın.</p>
      </Section>
    </Shell>
  )
}
