'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Shell } from '@/components/shell'
import { QrBox } from '@/components/qr-box'
import { Business, getActiveBusinesses, getServices, initializeData, Service } from '@/lib/store'
import { slugify, SITE_URL } from '@/lib/site'
import { addDays, getTodayKey, isBusinessOpen } from '@/lib/booking'

const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']

export function Profile({ slug }: { slug: string }) {
  const [biz, setBiz] = useState<Business | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [tick, setTick] = useState(0)
  const [next, setNext] = useState('')

  useEffect(() => {
    setLoaded(false)
    setFailed(false)
    initializeData().then((ok) => {
      if (!ok) { setFailed(true); setLoaded(true); return }
      const b = getActiveBusinesses().find((x) => slugify(x.name) === slug) || null
      setBiz(b)
      if (b) {
        const sv = getServices(b.id)
        setServices(sv)
        // Bugünden başlayarak işletmenin açık olduğu ilk günü bulur (doluluk bilgisi randevu ekranında gösterilir)
        for (let i = 0; i < 7; i++) {
          const d = addDays(getTodayKey(), i)
          if (isBusinessOpen(b.workingHours, d)) { setNext(d.split('-').reverse().join('.')); break }
        }
      }
      setLoaded(true)
    })
  }, [slug, tick])

  const url = `${SITE_URL}/isletme/${slug}/`
  const share = async () => {
    if (navigator.share) await navigator.share({ title: biz?.name, url }).catch(() => {})
    else { await navigator.clipboard?.writeText(url); alert('Bağlantı kopyalandı') }
  }

  if (!loaded) return <Shell><div className="max-w-5xl mx-auto px-4 py-20"><div className="h-10 w-1/2 bg-gray-200 rounded animate-pulse" /><div className="h-40 mt-6 bg-gray-100 rounded-2xl animate-pulse" /></div></Shell>
  if (failed) return <Shell><div role="alert" className="max-w-3xl mx-auto px-4 py-24 text-center"><h1 className="text-2xl font-black">Veritabanına şu anda ulaşılamıyor</h1><p className="mt-3 text-gray-600">İşletme bilgileri yüklenemedi.</p><button onClick={() => setTick(tick + 1)} className="mt-6 px-6 py-3 rounded-xl bg-black text-white font-bold">Tekrar dene</button></div></Shell>
  if (!biz) return <Shell><div className="max-w-3xl mx-auto px-4 py-24 text-center"><h1 className="text-3xl font-black">İşletme bulunamadı</h1><p className="mt-3 text-gray-600">Bu işletme yayında olmayabilir.</p><Link href="/isletmeler/" className="mt-6 inline-block px-6 py-3 rounded-xl bg-lime-400 font-bold">İşletmelere dön</Link></div></Shell>

  const wh = biz.workingHours
  return (
    <Shell>
      <header className="bg-[#101010] text-white px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-semibold text-[#A3FF12]">{biz.category}</p>
          <h1 className="text-3xl sm:text-5xl font-black mt-1">{biz.name}</h1>
          <p className="mt-3 text-gray-300 max-w-2xl">{biz.description}</p>
          <div className="mt-6 flex gap-3 flex-wrap">
            <Link href={`/panel/?isletme=${biz.id}#randevu-al`} className="px-6 py-3 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300">Randevu Al</Link>
            <button onClick={share} className="px-6 py-3 rounded-xl border border-gray-500 font-semibold">Paylaş</button>
          </div>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-6">
        <section className="md:col-span-2 space-y-6">
          <div className="rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4">Hizmetler ve fiyatlar</h2>
            <ul className="divide-y">
              {services.map((s) => <li key={s.id} className="py-3 flex justify-between gap-4"><span>{s.name} <span className="text-gray-500 text-sm">· {s.duration} dk</span></span><span className="font-bold">{s.price} ₺</span></li>)}
              {services.length === 0 && <li className="py-3 text-gray-500">Henüz hizmet eklenmemiş.</li>}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4">Çalışanlar</h2>
            <p className="text-gray-700">{biz.employees.map((e) => e.name).join(', ') || 'Belirtilmemiş'}</p>
          </div>
        </section>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-200 p-6 text-sm space-y-2">
            <h2 className="text-xl font-bold">Bilgiler</h2>
            <p><b>Adres:</b> {biz.address}</p>
            <p><b>Telefon:</b> <a className="underline" href={`tel:${biz.phone.replace(/\s/g, '')}`}>{biz.phone}</a></p>
            <p><b>Saatler:</b> {wh.start} – {wh.end}</p>
            <p><b>Günler:</b> {wh.days.map((d) => DAYS[d]).join(', ')}</p>
            <a className="inline-block underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(biz.address)}`}>Yol tarifi al</a>
            {next && <p className="pt-2"><b>İlk açık gün:</b> {next}</p>}
          </div>
          <div>
            <h2 className="text-lg font-bold mb-2">QR kod</h2>
            <QrBox url={url} name={slug} />
          </div>
        </aside>
      </div>
    </Shell>
  )
}
