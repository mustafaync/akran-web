import Link from 'next/link'
import { FAQ, SECTORS } from '@/lib/site'

const ADV = [
  ['Çakışma yok', 'Aynı çalışana aynı saatte iki randevu veritabanı tarafından engellenir.'],
  ['Her cihazda', 'Telefon, tablet ve bilgisayar tarayıcısında uygulama indirmeden çalışır.'],
  ['Web ve Android', 'Web sitesi ve Android uygulaması aynı veritabanını kullanır.'],
  ['Güvenli veri', 'Her kullanıcı yalnızca yetkili olduğu veriyi görür.'],
]

export function Advantages() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black mb-8">Neden AKRAN?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ADV.map(([t, d]) => <div key={t} className="rounded-2xl border border-gray-200 p-6"><h3 className="font-bold text-lg">{t}</h3><p className="text-gray-600 mt-2 text-sm">{d}</p></div>)}
        </div>
      </div>
    </section>
  )
}

export function Audience() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#101010] text-white p-8"><h2 className="text-2xl font-black text-[#A3FF12]">İşletmeler için</h2><ul className="mt-4 space-y-2 text-gray-200"><li>• Hizmet, süre ve fiyat yönetimi</li><li>• Çalışan ve çalışma saatleri</li><li>• Randevu onaylama, tamamlama, iptal</li><li>• Gelir özeti ve bildirimler</li></ul><Link href="/ozellikler/" className="inline-block mt-6 underline">Tüm özellikler</Link></div>
        <div className="rounded-2xl bg-white border border-gray-200 p-8"><h2 className="text-2xl font-black">Müşteriler için</h2><ul className="mt-4 space-y-2 text-gray-700"><li>• İşletme arama ve filtreleme</li><li>• Çalışan ve saat seçerek randevu</li><li>• Randevuları görüntüleme ve iptal</li><li>• Hesap açmadan işletmeleri inceleme</li></ul><Link href="/isletmeler/" className="inline-block mt-6 underline">İşletmeleri keşfet</Link></div>
      </div>
    </section>
  )
}

export function QrSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-black">İşletmenize özel sayfa ve QR kod</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Her yayındaki işletmenin kendi adresi vardır (örneğin /isletme/makas-berber/). Sayfadaki QR kodu PNG veya SVG olarak indirip yazdırabilirsiniz; kod doğrudan işletme sayfasını açar.</p>
        <Link href="/isletmeler/" className="inline-block mt-6 px-6 py-3 rounded-xl bg-[#101010] text-white font-bold">Örnek işletme sayfalarına bak</Link>
      </div>
    </section>
  )
}

export function Sectors() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black mb-8">Desteklenen sektörler</h2>
        <div className="flex flex-wrap gap-3">
          {SECTORS.map((s) => <Link key={s.slug} href={`/sektorler/${s.slug}/`} className="px-4 py-2 rounded-full bg-white border border-gray-200 hover:border-lime-400 font-medium">{s.name}</Link>)}
        </div>
      </div>
    </section>
  )
}

export function PricingNote() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-black">Şu anda ücretsiz</h2>
        <p className="mt-4 text-gray-600">AKRAN’ı kullanmak için herhangi bir ücret ödemezsiniz. Ücretli paketler henüz yayında değildir.</p>
        <Link href="/fiyatlandirma/" className="inline-block mt-6 underline">Fiyatlandırma sayfası</Link>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F8FA]">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black mb-6">Sıkça sorulan sorular</h2>
        <div className="space-y-3">
          {FAQ.slice(0, 5).map((f) => <details key={f.q} className="rounded-2xl border border-gray-200 bg-white p-5"><summary className="font-bold cursor-pointer">{f.q}</summary><p className="mt-3 text-gray-700">{f.a}</p></details>)}
        </div>
        <Link href="/sss/" className="inline-block mt-5 underline">Tüm sorular</Link>
      </div>
    </section>
  )
}
