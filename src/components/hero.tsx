'use client'

import Link from 'next/link'

// Ürün önizlemesi: örnek bir panel görünümüdür; gerçek müşteri verisi değildir.
function Preview() {
  const rows = [['10:00', 'Saç Kesimi', 'Onaylandı', 'bg-blue-100 text-blue-800'], ['10:30', 'Sakal Tıraşı', 'Bekliyor', 'bg-orange-100 text-orange-800'], ['11:00', 'Saç + Sakal', 'Tamamlandı', 'bg-green-100 text-green-800']]
  return (
    <div className="rounded-2xl bg-[#1A1A1A] p-4 sm:p-5 shadow-xl border border-white/10 text-white" aria-label="Örnek yönetim paneli önizlemesi">
      <div className="flex justify-between text-xs text-gray-400 mb-3"><span>Günlük randevular</span><span>Örnek ekran</span></div>
      <div className="space-y-2">
        {rows.map(([t, s, st, c]) => (
          <div key={t} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm"><span className="font-semibold">{t}</span><span className="text-gray-300">{s}</span><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${c}`}>{st}</span></div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4 mb-2">Saat seçimi</p>
      <div className="flex gap-2 flex-wrap">{['12:00', '12:30', '13:00', '13:30'].map((t, i) => <span key={t} className={`px-3 py-1.5 rounded-lg text-sm ${i === 1 ? 'bg-[#A3FF12] text-black font-bold' : 'bg-white/10'}`}>{t}</span>)}</div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="inline-block text-sm font-semibold bg-[#101010] text-[#A3FF12] px-3 py-1 rounded-full mb-5">Akıllı Kolay Randevu</p>
          <h1 className="text-4xl sm:text-6xl font-black text-[#171717] leading-tight tracking-tight">Randevularını yönet, <span className="bg-[#A3FF12] px-2 rounded-lg">zamanını kazan.</span></h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl">AKRAN ile işletmeni dijitalleştir, müşterilerinin günün her saatinde kolayca randevu almasını sağla. Şu anda tamamen ücretsiz.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/isletmeler/" className="px-7 py-3 rounded-xl bg-[#A3FF12] text-black font-bold text-center hover:brightness-95">Randevu Al</Link>
            <Link href="/login/#kayit" className="px-7 py-3 rounded-xl bg-[#101010] text-white font-bold text-center hover:bg-black">İşletmemi Ekle</Link>
            <Link href="/demo/" className="px-7 py-3 rounded-xl border border-gray-300 bg-white font-semibold text-center hover:bg-gray-50">Canlı Demoyu İncele</Link>
          </div>
        </div>
        <Preview />
      </div>
    </section>
  )
}
