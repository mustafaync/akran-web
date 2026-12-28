'use client'

import { AnimatePresence, m, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Bu bileşen örnek bir randevu ekranıdır; gerçek işletme verisi değildir.
export const DEMO_SERVICES = [
  { n: 'Saç Kesimi', d: '30 dk', p: '₺350' },
  { n: 'Sakal Tıraşı', d: '20 dk', p: '₺200' },
  { n: 'Saç + Sakal', d: '50 dk', p: '₺500' },
]
export const DEMO_DAYS = [
  { w: 'Pzt', n: 14 },
  { w: 'Sal', n: 15 },
  { w: 'Çar', n: 16 },
  { w: 'Per', n: 17 },
  { w: 'Cum', n: 18 },
]
export const DEMO_TIMES = ['13:00', '13:30', '14:00', '14:30', '15:00', '15:30']
const BUSY = [1, 4] // 13:30 ve 15:00 dolu
const AUTO = { s: 0, d: 2, t: 3 }
const EMPTY = { s: -1, d: -1, t: -1 }
const DURATIONS = [1500, 1500, 1400, 1400, 1100, 4600]

const NEON = '#A3FF12'

export function Check({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M4 10.5l3.5 3.5L16 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ServiceList({ selected, onPick }: { selected: number; onPick?: (i: number) => void }) {
  return (
    <div className="grid gap-2" role="radiogroup" aria-label="Hizmet">
      {DEMO_SERVICES.map((s, i) => {
        const on = selected === i
        return (
          <button
            key={s.n}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick?.(i)}
            className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${on ? 'bg-[#101010] text-white shadow-lg shadow-black/10 scale-[1.01]' : 'bg-gray-50 text-gray-800 hover:bg-gray-100'} ${onPick ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className={`grid place-items-center w-5 h-5 rounded-full border-2 shrink-0 transition-colors duration-300 ${on ? 'border-[#A3FF12] bg-[#A3FF12] text-black' : 'border-gray-300'}`}>{on && <Check className="w-3 h-3" />}</span>
              <span className="font-semibold truncate">{s.n}</span>
            </span>
            <span className={`text-sm shrink-0 ${on ? 'text-gray-300' : 'text-gray-500'}`}>{s.d} · {s.p}</span>
          </button>
        )
      })}
    </div>
  )
}

export function DateStrip({ selected, onPick }: { selected: number; onPick?: (i: number) => void }) {
  return (
    <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Tarih">
      {DEMO_DAYS.map((d, i) => {
        const on = selected === i
        return (
          <button
            key={d.n}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick?.(i)}
            className={`rounded-2xl py-2.5 text-center transition-all duration-300 ${on ? 'bg-[#A3FF12] text-black font-bold shadow-md shadow-lime-300/40 scale-105' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'} ${onPick ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <span className="block text-[11px] uppercase tracking-wide opacity-70">{d.w}</span>
            <span className="block text-lg leading-tight font-bold">{d.n}</span>
          </button>
        )
      })}
    </div>
  )
}

export function TimeGrid({ selected, booked, onPick }: { selected: number; booked?: boolean; onPick?: (i: number) => void }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2" role="radiogroup" aria-label="Saat">
      {DEMO_TIMES.map((t, i) => {
        const busy = BUSY.includes(i) || (booked && selected === i)
        const on = selected === i && !busy
        return (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={busy || !onPick}
            onClick={() => onPick?.(i)}
            className={`rounded-xl py-2 text-sm transition-all duration-300 ${busy ? 'bg-gray-100 text-gray-400 line-through' : on ? 'bg-[#101010] text-[#A3FF12] font-bold scale-105 shadow-md' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'} ${onPick && !busy ? 'cursor-pointer' : 'cursor-default'}`}
          >
            {t}
          </button>
        )
      })}
    </div>
  )
}

/** Seçilen günün takvim şeridi: dolu saatler gri, yeni randevu yeşil belirir. */
export function DayStrip({ newAt }: { newAt: number }) {
  return (
    <div className="grid grid-cols-6 gap-1.5" aria-label="Takvim">
      {DEMO_TIMES.map((t, i) => {
        const busy = BUSY.includes(i)
        const fresh = newAt === i
        return (
          <div key={t} className="relative h-12 rounded-lg bg-gray-50 overflow-hidden">
            <span className="absolute top-1 left-1.5 text-[10px] text-gray-400">{t}</span>
            {busy && <div className="absolute inset-x-1 bottom-1 top-4 rounded-md bg-gray-200" />}
            <AnimatePresence>
              {fresh && (
                <m.div
                  key="new"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="absolute inset-x-1 bottom-1 top-4 rounded-md bg-[#A3FF12] shadow-[0_0_18px_rgba(163,255,18,.8)]"
                />
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

function Label({ children, done }: { children: string; done?: boolean }) {
  return (
    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
      {children}
      {done && <span className="text-black bg-[#A3FF12] rounded-full p-0.5"><Check className="w-2.5 h-2.5" /></span>}
    </p>
  )
}

export function AppFrame({ children, title = 'Makas Berber', className = '' }: { children: React.ReactNode; title?: string; className?: string }) {
  return (
    <div className={`relative rounded-[28px] bg-white shadow-[0_30px_80px_-20px_rgba(16,16,16,.25),0_0_0_1px_rgba(16,16,16,.06)] ${className}`}>
      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <span className="grid place-items-center w-8 h-8 rounded-xl bg-[#101010] text-[#A3FF12] text-sm font-black">A</span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-gray-900">{title}</p>
            <p className="text-[11px] text-gray-500">Randevu al</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 rounded-full px-2 py-1">Örnek ekran</span>
      </div>
      {children}
    </div>
  )
}

/** Hizmet → tarih → saat → onay → bildirim → takvim akışını kendiliğinden oynatan etkileşimli demo. */
export function BookingDemo({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState(0)
  const [sel, setSel] = useState(EMPTY)
  const [manual, setManual] = useState(false)

  // Azaltılmış harekette son (onaylanmış) durumu sabit göster.
  useEffect(() => {
    if (reduce) { setSel(AUTO); setPhase(5) }
  }, [reduce])

  // Kendiliğinden oynatma (yavaş ve döngüsel).
  useEffect(() => {
    if (reduce || manual || !inView) return
    const id = setTimeout(() => {
      const next = (phase + 1) % 6
      setPhase(next)
      setSel(next === 0 ? EMPTY : { s: AUTO.s, d: next >= 2 ? AUTO.d : -1, t: next >= 3 ? AUTO.t : -1 })
    }, DURATIONS[phase])
    return () => clearTimeout(id)
  }, [phase, manual, reduce, inView])

  // Kullanıcı dokunduktan 10 sn sonra otomatik akışa dön.
  useEffect(() => {
    if (!manual) return
    const id = setTimeout(() => { setManual(false); setPhase(0); setSel(EMPTY) }, 10000)
    return () => clearTimeout(id)
  }, [manual, sel, phase])

  const touch = (patch: Partial<typeof EMPTY>) => {
    setManual(true)
    if (phase >= 4) setPhase(0)
    setSel((o) => ({ ...(phase >= 4 ? EMPTY : o), ...patch }))
  }
  const complete = sel.s >= 0 && sel.d >= 0 && sel.t >= 0
  const confirm = () => {
    if (!complete || phase >= 4) return
    setManual(true)
    setPhase(4)
    setTimeout(() => setPhase(5), 900)
  }
  const confirmed = phase === 5
  const creating = phase === 4

  return (
    <div ref={ref} className={`relative ${className}`}>
      <AppFrame>
        <div className="p-5 space-y-5">
          <div>
            <Label done={sel.s >= 0}>Hizmet</Label>
            <ServiceList selected={sel.s} onPick={(i) => touch({ s: i })} />
          </div>
          <div>
            <Label done={sel.d >= 0}>Tarih</Label>
            <DateStrip selected={sel.d} onPick={(i) => touch({ d: i })} />
          </div>
          <div>
            <Label done={sel.t >= 0}>Saat</Label>
            <TimeGrid selected={sel.t} booked={confirmed} onPick={(i) => touch({ t: i })} />
          </div>
          <button
            type="button"
            onClick={confirm}
            disabled={!complete && !confirmed}
            className={`w-full rounded-2xl py-3.5 font-bold transition-all duration-300 active:scale-[.98] ${confirmed ? 'bg-[#A3FF12] text-black' : complete ? 'bg-[#101010] text-white hover:bg-black' : 'bg-gray-100 text-gray-400'}`}
          >
            {confirmed ? (
              <span className="inline-flex items-center gap-2"><Check className="w-4 h-4" /> Randevu oluşturuldu</span>
            ) : creating ? (
              <span className="inline-flex items-center gap-2"><span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white" style={{ animation: 'spin-slow .7s linear infinite' }} /> Oluşturuluyor…</span>
            ) : (
              'Randevu Oluştur'
            )}
          </button>
          <div>
            <Label>Takvim · Çarşamba 16</Label>
            <DayStrip newAt={confirmed ? sel.t : -1} />
          </div>
        </div>
      </AppFrame>

      <AnimatePresence>
        {confirmed && (
          <m.div
            key="toast"
            initial={{ opacity: 0, y: -16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="absolute -top-4 right-3 sm:-right-6 flex items-center gap-3 rounded-2xl bg-[#101010] text-white pl-3 pr-4 py-3 shadow-2xl shadow-black/25"
            role="status"
          >
            <span className="grid place-items-center w-8 h-8 rounded-full bg-[#A3FF12] text-black"><Check /></span>
            <span className="leading-tight">
              <span className="block text-sm font-bold">Randevunuz onaylandı</span>
              <span className="block text-xs text-gray-300">Çar 16 · {DEMO_TIMES[sel.t] ?? '14:30'}</span>
            </span>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { NEON }
