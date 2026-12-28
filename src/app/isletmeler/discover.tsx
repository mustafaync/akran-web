'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Shell, PageHead } from '@/components/shell'
import { Business, getActiveBusinesses, getServices, initializeData } from '@/lib/store'
import { getTodayKey, isBusinessOpen, getCurrentMinutes, timeToMinutes } from '@/lib/booking'
import { slugify } from '@/lib/site'

const FAV_KEY = 'akran-favoriler'

export function Discover() {
  const [list, setList] = useState<Business[]>([])
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [openNow, setOpenNow] = useState(false)
  const [sort, setSort] = useState<'rating' | 'price' | 'name'>('rating')
  const [favs, setFavs] = useState<string[]>([])

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')) } catch { setFavs([]) }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const load = () => {
    setLoaded(false)
    setFailed(false)
    initializeData().then((ok) => {
      if (ok) setList(getActiveBusinesses().filter((b) => getServices(b.id).length > 0))
      setFailed(!ok)
      setLoaded(true)
    })
  }

  const toggleFav = (id: string) => {
    const next = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id]
    setFavs(next)
    try { localStorage.setItem(FAV_KEY, JSON.stringify(next)) } catch { /* depolama kapalıysa sessizce geç */ }
  }

  const cats = useMemo(() => Array.from(new Set(list.map((b) => b.category))).filter(Boolean), [list])
  const minPrice = (b: Business) => Math.min(...getServices(b.id).map((s) => s.price), Infinity)

  const isOpenNow = (b: Business) => {
    const today = getTodayKey()
    const m = getCurrentMinutes()
    return isBusinessOpen(b.workingHours, today) && m >= timeToMinutes(b.workingHours.start) && m < timeToMinutes(b.workingHours.end)
  }

  const shown = useMemo(() => {
    const term = q.trim().toLocaleLowerCase('tr')
    let r = list.filter((b) => {
      const text = [b.name, b.category, b.address, ...getServices(b.id).map((s) => s.name)].join(' ').toLocaleLowerCase('tr')
      if (term && !text.includes(term)) return false
      if (cat && b.category !== cat) return false
      if (maxPrice && minPrice(b) > Number(maxPrice)) return false
      if (openNow && !isOpenNow(b)) return false
      return true
    })
    r = [...r].sort((a, b) => sort === 'rating' ? b.rating - a.rating : sort === 'price' ? minPrice(a) - minPrice(b) : a.name.localeCompare(b.name, 'tr'))
    return r
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, q, cat, maxPrice, openNow, sort])

  const input = 'w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-lime-400'
  return (
    <Shell>
      <PageHead kicker="İşletmeler" title="İşletmeleri keşfet" lead="İşletme, hizmet, kategori veya semt adıyla ara. Yalnızca yayındaki işletmeler listelenir." />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input className={`${input} lg:col-span-2`} placeholder="İşletme, hizmet veya semt ara" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Ara" />
          <select className={input} value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Kategori"><option value="">Tüm kategoriler</option>{cats.map((c) => <option key={c}>{c}</option>)}</select>
          <input className={input} type="number" min="0" placeholder="En yüksek başlangıç fiyatı (₺)" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} aria-label="Fiyat" />
          <select className={input} value={sort} onChange={(e) => setSort(e.target.value as any)} aria-label="Sırala"><option value="rating">Puana göre</option><option value="price">Fiyata göre</option><option value="name">Ada göre</option></select>
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={openNow} onChange={(e) => setOpenNow(e.target.checked)} /> Şu anda açık olanlar</label>

        {!loaded && <div className="mt-8 grid md:grid-cols-2 gap-5">{[0, 1, 2, 3].map((i) => <div key={i} className="h-44 rounded-2xl bg-gray-100 animate-pulse" />)}</div>}
        {loaded && failed && (
          <div role="alert" className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-bold text-red-800">Veritabanına şu anda ulaşılamıyor.</p>
            <p className="text-sm text-red-700 mt-1">İşletme listesi yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.</p>
            <button onClick={load} className="mt-4 px-5 py-2 rounded-xl bg-black text-white font-semibold">Tekrar dene</button>
          </div>
        )}
        {loaded && !failed && shown.length === 0 && <p className="mt-10 text-center text-gray-600">Aramaya uygun işletme bulunamadı.</p>}
        <div className="mt-8 grid md:grid-cols-2 gap-5">
          {shown.map((b) => {
            const p = minPrice(b)
            return (
              <article key={b.id} className="rounded-2xl border border-gray-200 p-5 bg-white flex flex-col">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <p className="text-xs font-semibold text-lime-600">{b.category}</p>
                    <h2 className="text-xl font-bold">{b.name}</h2>
                  </div>
                  <button onClick={() => toggleFav(b.id)} aria-label={favs.includes(b.id) ? 'Favoriden çıkar' : 'Favoriye ekle'} className="text-2xl leading-none">{favs.includes(b.id) ? '★' : '☆'}</button>
                </div>
                <p className="text-sm text-gray-600 mt-1">{b.address}</p>
                <p className="text-sm mt-2">
                  {b.rating > 0 && <span className="font-semibold">★ {b.rating.toFixed(1)}</span>}
                  {p !== Infinity && <span className="ml-3 text-gray-700">{p} ₺ ve üzeri</span>}
                  <span className={`ml-3 ${isOpenNow(b) ? 'text-green-600' : 'text-gray-500'}`}>{isOpenNow(b) ? 'Şu anda açık' : 'Şu anda kapalı'}</span>
                </p>
                <div className="mt-4 flex gap-2">
                  <Link href={`/isletme/${slugify(b.name)}/`} className="px-4 py-2 rounded-xl border border-gray-300 font-semibold text-sm">İşletme sayfası</Link>
                  <Link href={`/panel/?isletme=${b.id}#randevu-al`} className="px-4 py-2 rounded-xl bg-lime-400 font-bold text-sm hover:bg-lime-300">Randevu Al</Link>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mt-8 text-xs text-gray-500">Favoriler yalnızca bu tarayıcıda saklanır.</p>
      </div>
    </Shell>
  )
}
