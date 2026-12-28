import Link from 'next/link'
import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('Fiyatlandırma | AKRAN Online Randevu Sistemi', 'AKRAN şu anda ücretsizdir. Ücretli paketler henüz yayında değildir.', '/fiyatlandirma/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Fiyatlandırma" title="Şu anda AKRAN ücretsizdir" lead="Herhangi bir ücret tahsil edilmemektedir. Ücretli paket planı oluşturulduğunda burada duyurulacaktır." />
      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border-2 border-lime-400 p-6 bg-white">
            <p className="text-sm font-semibold text-lime-600">Şu an geçerli</p>
            <h2 className="text-2xl font-black mt-1">Ücretsiz kullanım</h2>
            <p className="mt-2 text-3xl font-black">0 ₺</p>
            <ul className="mt-4 space-y-2 text-gray-700 text-sm"><li>✓ Randevu yönetimi</li><li>✓ Hizmet ve çalışan yönetimi</li><li>✓ Müşteri paneli</li><li>✓ Web ve Android</li></ul>
            <Link href="/login/#kayit" className="mt-6 block text-center px-5 py-3 rounded-xl bg-lime-400 font-bold hover:bg-lime-300">Ücretsiz Başla</Link>
          </div>
          {['Başlangıç', 'Profesyonel', 'Kurumsal'].slice(0, 2).map((n) => (
            <div key={n} className="rounded-2xl border border-gray-200 p-6 bg-gray-50">
              <p className="text-sm font-semibold text-gray-500">Planlanıyor</p>
              <h2 className="text-2xl font-black mt-1">{n}</h2>
              <p className="mt-2 text-gray-600">Fiyat ve kapsam henüz belirlenmedi. Satışa sunulmamıştır.</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-gray-500">Başlangıç, Profesyonel ve Kurumsal paketler ileride hazırlanabilir. Şu anda satın alınabilir bir paket yoktur.</p>
      </Section>
    </Shell>
  )
}
