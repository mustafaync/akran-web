import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('Nasıl Çalışır? | AKRAN Online Randevu', 'AKRAN ile işletme kurulumu ve müşteri randevusu dört adımda nasıl çalışır?', '/nasil-calisir/')

const steps = [
  ['İşletme kurulur', 'İşletme hesabı açılır; hizmetler, süreler, fiyatlar, çalışanlar ve çalışma saatleri panelden girilir.'],
  ['Müşteri işletmeyi bulur', 'Müşteri İşletmeler sayfasından arar ya da işletmenin kendi bağlantısını açar.'],
  ['Hizmet, çalışan ve saat seçilir', 'Dolu saatler gösterilmez. Hizmet süresine uygun boş saatler listelenir.'],
  ['Randevu oluşur', 'Randevu veritabanına yazılır. Aynı çalışan için çakışan kayıt veritabanı tarafından reddedilir. İşletme panelinde görünür.'],
]

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Nasıl Çalışır?" title="Dört adımda randevu" />
      <Section>
        <ol className="space-y-5">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-4 rounded-2xl border border-gray-200 p-6">
              <span className="shrink-0 w-10 h-10 rounded-full bg-[#101010] text-[#A3FF12] font-black flex items-center justify-center">{i + 1}</span>
              <div><h2 className="font-bold text-lg">{t}</h2><p className="text-gray-700 mt-1">{d}</p></div>
            </li>
          ))}
        </ol>
      </Section>
    </Shell>
  )
}
