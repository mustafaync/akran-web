'use client'

import Link from 'next/link'

const COLS: { title: string; links: [string, string][] }[] = [
  { title: 'Ürün', links: [['Özellikler', '/ozellikler/'], ['Nasıl Çalışır?', '/nasil-calisir/'], ['Fiyatlandırma', '/fiyatlandirma/'], ['Canlı Demo', '/demo/']] },
  { title: 'İşletmeler', links: [['İşletmeleri Keşfet', '/isletmeler/'], ['Sektörler', '/sektorler/'], ['İşletmemi Ekle', '/login/#kayit']] },
  { title: 'Destek', links: [['Yardım Merkezi', '/yardim/'], ['Sıkça Sorulan Sorular', '/sss/'], ['İletişim', '/iletisim/'], ['Blog', '/blog/'], ['Hakkımızda', '/hakkimizda/']] },
  { title: 'Yasal', links: [['Gizlilik Politikası', '/gizlilik/'], ['Kullanım Koşulları', '/kullanim-kosullari/'], ['KVKK Aydınlatma Metni', '/kvkk/'], ['Çerez Politikası', '/cerez/']] },
]

export function Footer() {
  return (
    <footer className="bg-[#101010] text-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          <div>
            <h3 className="font-black text-xl mb-3">AKRAN<span className="text-[#A3FF12]">.</span></h3>
            <p className="text-gray-400 text-sm">Akıllı Kolay Randevu. Randevuyla çalışan işletmeler için çevrimiçi randevu yönetimi.</p>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h4 className="font-semibold mb-4">{c.title}</h4>
              <ul className="space-y-2 text-sm">
                {c.links.map(([l, h]) => <li key={h}><Link href={h} className="text-gray-400 hover:text-white transition">{l}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-wrap justify-between gap-3 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} AKRAN. Tüm hakları saklıdır.</p>
          <p><a className="hover:text-white" href="https://github.com/mustafaync/akran-web">GitHub</a> · Dil: Türkçe</p>
        </div>
      </div>
    </footer>
  )
}
