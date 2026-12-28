import Link from 'next/link'
import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('Özellikler | AKRAN – Online Randevu Sistemi', 'AKRAN ile çalışan bazlı randevu, çakışma engelleme, işletme paneli ve müşteri paneli özelliklerini keşfedin.', '/ozellikler/')

const business = ['Randevu listesi ve durum yönetimi (onayla, tamamla, iptal et, gelmedi)', 'Hizmet ekleme, süre ve fiyat tanımlama', 'Çalışan ekleme ve hizmet yetkilendirme', 'Çalışma günleri ve saatleri', 'Genel bakış ekranı: randevu sayıları ve gelir', 'Site içi bildirimler']
const customer = ['İşletme arama ve kategoriye göre filtreleme', 'Hizmet, çalışan, tarih ve saat seçerek randevu alma', 'En yakın boş saat önerisi', 'Randevuları görüntüleme ve iptal etme', 'Profil düzenleme ve hesap silme', 'Telefon tarayıcısında uygulama indirmeden kullanım']
const tech = ['Aynı çalışan için çakışan randevular veritabanı seviyesinde engellenir', 'Her kullanıcı yalnızca yetkili olduğu veriyi görür (RLS)', 'Web ve Android uygulaması aynı veritabanını kullanır', 'Saatler Türkiye saatine göre çalışır']

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-gray-200 p-6 bg-white">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <ul className="space-y-2 text-gray-700">{items.map((i) => <li key={i} className="flex gap-2"><span className="text-lime-500 font-bold">✓</span>{i}</li>)}</ul>
    </div>
  )
}

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Özellikler" title="Randevu yönetimi için ihtiyacınız olanlar" lead="Aşağıdaki özelliklerin tamamı bugün çalışan özelliklerdir. Henüz yayında olmayan özellikler Sıkça Sorulan Sorular sayfasında belirtilmiştir." />
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          <List title="İşletmeler için" items={business} />
          <List title="Müşteriler için" items={customer} />
          <List title="Altyapı ve güvenlik" items={tech} />
        </div>
        <div className="mt-10"><Link href="/login/#kayit" className="inline-block px-6 py-3 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300">Ücretsiz Başla</Link></div>
      </Section>
    </Shell>
  )
}
