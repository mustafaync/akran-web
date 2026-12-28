'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Shell } from '@/components/shell'

// Canlı demo: tüm veriler yalnızca bu sayfanın belleğindedir. Gerçek veritabanına hiçbir şey yazılmaz.
const SERVICES = [{ id: 1, name: 'Saç Kesimi', dur: 30, price: 300 }, { id: 2, name: 'Sakal Tıraşı', dur: 30, price: 150 }, { id: 3, name: 'Saç + Sakal', dur: 60, price: 400 }]
const STAFF = ['Demo Usta 1', 'Demo Usta 2']
const TIMES = ['10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30']
type Appt = { id: number; customer: string; service: string; staff: string; time: string; status: 'Bekliyor' | 'Onaylandı' | 'İptal Edildi' }

export default function Demo() {
  const [mode, setMode] = useState<'customer' | 'business'>('customer')
  const [service, setService] = useState(SERVICES[0])
  const [staff, setStaff] = useState(STAFF[0])
  const [time, setTime] = useState('')
  const [name, setName] = useState('Demo Müşteri')
  const [list, setList] = useState<Appt[]>([{ id: 1, customer: 'Örnek Kişi', service: 'Saç Kesimi', staff: 'Demo Usta 1', time: '10:30', status: 'Onaylandı' }])
  const [msg, setMsg] = useState('')

  const taken = (t: string) => list.some((a) => a.staff === staff && a.time === t && a.status !== 'İptal Edildi')
  const book = () => {
    if (!time) return setMsg('Önce bir saat seçin.')
    if (taken(time)) return setMsg('Bu saat dolu.')
    setList([...list, { id: Date.now(), customer: name, service: service.name, staff, time, status: 'Bekliyor' }])
    setMsg('Demo randevu oluşturuldu. İşletme görünümünden görebilirsiniz.')
    setTime('')
  }
  const set = (id: number, status: Appt['status']) => setList(list.map((a) => (a.id === id ? { ...a, status } : a)))
  const tab = (m: typeof mode, t: string) => <button onClick={() => setMode(m)} className={`px-4 py-2 rounded-lg font-semibold ${mode === m ? 'bg-lime-400' : 'bg-gray-100'}`}>{t}</button>

  return (
    <Shell>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">Bu bir demodur. “AKRAN Demo Berber” gerçek bir işletme değildir ve girdiğiniz veriler kaydedilmez.</p>
        <h1 className="text-3xl font-black mt-6">AKRAN Demo Berber</h1>
        <div className="mt-4 flex gap-2">{tab('customer', 'Müşteri demosu')}{tab('business', 'İşletme paneli demosu')}</div>
        {mode === 'customer' ? (
          <div className="mt-6 grid gap-5">
            <div><h2 className="font-bold mb-2">1. Hizmet</h2><div className="flex gap-2 flex-wrap">{SERVICES.map((s) => <button key={s.id} onClick={() => setService(s)} className={`px-4 py-2 rounded-xl border ${service.id === s.id ? 'border-lime-500 bg-lime-50' : 'border-gray-300'}`}>{s.name} · {s.dur} dk · {s.price} ₺</button>)}</div></div>
            <div><h2 className="font-bold mb-2">2. Çalışan</h2><div className="flex gap-2">{STAFF.map((s) => <button key={s} onClick={() => setStaff(s)} className={`px-4 py-2 rounded-xl border ${staff === s ? 'border-lime-500 bg-lime-50' : 'border-gray-300'}`}>{s}</button>)}</div></div>
            <div><h2 className="font-bold mb-2">3. Saat (örnek gün)</h2><div className="flex gap-2 flex-wrap">{TIMES.map((t) => <button key={t} disabled={taken(t)} onClick={() => setTime(t)} className={`px-3 py-2 rounded-lg border ${time === t ? 'border-lime-500 bg-lime-50' : 'border-gray-300'} disabled:opacity-40 disabled:line-through`}>{t}</button>)}</div></div>
            <div><h2 className="font-bold mb-2">4. Adınız</h2><input value={name} onChange={(e) => setName(e.target.value)} className="px-4 py-2 rounded-xl border border-gray-300" /></div>
            <div><button onClick={book} className="px-6 py-3 rounded-xl bg-black text-white font-bold">Randevuyu onayla</button>{msg && <p className="mt-3 text-sm" role="status">{msg}</p>}</div>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            <p className="text-gray-600">Günlük randevular: {list.filter((a) => a.status !== 'İptal Edildi').length}</p>
            {list.map((a) => (
              <div key={a.id} className="rounded-xl border border-gray-200 p-4 flex flex-wrap justify-between gap-3 items-center">
                <div><b>{a.time}</b> · {a.customer} · {a.service} · {a.staff}</div>
                <div className="flex items-center gap-2"><span className="text-sm font-semibold">{a.status}</span>
                  <button onClick={() => set(a.id, 'Onaylandı')} className="px-3 py-1 rounded-lg bg-blue-100 text-sm">Onayla</button>
                  <button onClick={() => set(a.id, 'İptal Edildi')} className="px-3 py-1 rounded-lg bg-red-100 text-sm">İptal</button></div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-10 text-sm text-gray-600">Gerçek sistemi denemek için <Link className="underline" href="/login/#kayit">ücretsiz kayıt olun</Link>.</p>
      </div>
    </Shell>
  )
}
