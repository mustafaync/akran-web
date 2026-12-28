'use client'

import Link from 'next/link'
import QRCode from 'qrcode'
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FAQ, SECTORS, SITE_URL } from '@/lib/site'
import { Reveal } from '@/components/home/motion'
import { AppFrame, Check, DateStrip, DEMO_SERVICES, DEMO_TIMES, ServiceList, TimeGrid } from '@/components/home/booking-demo'

const wrap = 'w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'

function Eyebrow({ children }: { children: string }) {
  return <p className="inline-flex items-center gap-2 text-sm font-semibold text-black"><span className="w-6 h-[3px] rounded-full bg-[#A3FF12]" />{children}</p>
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 2 — Randevu almak hiç bu kadar kolay olmamıştı (sticky + scroll) */
/* ------------------------------------------------------------------ */
const STORY = [
  { t: 'Hizmeti seç', d: 'Süresi ve fiyatıyla tüm hizmetler tek ekranda.' },
  { t: 'Günü ve saati seç', d: 'Dolu saatler hiç gösterilmez, çakışma olmaz.' },
  { t: 'Onayla, bitti', d: 'Randevun anında takvime ve bildirimlerine düşer.' },
]

function StoryVisual({ step }: { step: number }) {
  return (
    <AppFrame className="w-full max-w-sm mx-auto">
      <div className="p-5 min-h-[330px]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={step}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Hizmet seç</p>
                <ServiceList selected={0} />
              </>
            )}
            {step === 1 && (
              <div className="space-y-5">
                <div><p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Tarih</p><DateStrip selected={2} /></div>
                <div><p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Saat</p><TimeGrid selected={3} /></div>
              </div>
            )}
            {step === 2 && (
              <div className="text-center pt-4">
                <span className="anim-pop mx-auto grid place-items-center w-16 h-16 rounded-full bg-[#A3FF12] text-black shadow-[0_0_40px_rgba(163,255,18,.7)]"><Check className="w-8 h-8" /></span>
                <p className="mt-5 text-xl font-black">Randevunuz onaylandı</p>
                <div className="mt-5 rounded-2xl bg-gray-50 p-4 text-left text-sm space-y-2">
                  <p className="flex justify-between"><span className="text-gray-500">Hizmet</span><b>{DEMO_SERVICES[0].n}</b></p>
                  <p className="flex justify-between"><span className="text-gray-500">Gün</span><b>Çarşamba 16</b></p>
                  <p className="flex justify-between"><span className="text-gray-500">Saat</span><b>{DEMO_TIMES[3]}</b></p>
                </div>
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </AppFrame>
  )
}

export function Story() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(2, Math.max(0, Math.floor(v * 3)))))
  const grow = useTransform(scrollYProgress, [0, 1], [0.04, 1])

  return (
    <section ref={ref} id="nasil" className="relative h-[250vh] lg:h-[280vh] bg-gradient-to-b from-white via-[#F7FFE8] to-white">
      <div className="sticky top-0 h-[100svh] flex items-center pt-16">
        <div className={`${wrap} grid lg:grid-cols-2 gap-6 lg:gap-16 items-center`}>
          <div>
            <Eyebrow>Müşteriler için</Eyebrow>
            <h2 className="mt-3 text-[1.9rem] leading-tight sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717]">Randevu almak hiç bu kadar kolay olmamıştı.</h2>

            <div className="relative mt-5 lg:mt-10 lg:pl-8">
              <div aria-hidden className="hidden lg:block absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-gray-200 overflow-hidden">
                <m.div className="w-full h-full origin-top bg-[#A3FF12]" style={{ scaleY: reduce ? 1 : grow }} />
              </div>
              <ol className="space-y-1 lg:space-y-6">
                {STORY.map((s, i) => (
                  <li key={s.t} className={`${i === active ? 'block' : 'hidden lg:block'} transition-opacity duration-500 ${i === active ? 'opacity-100' : 'lg:opacity-35'}`}>
                    <p className="flex items-center gap-3 text-lg sm:text-2xl font-bold text-black">
                      <span className={`grid place-items-center w-8 h-8 rounded-full text-sm font-black transition-colors duration-500 ${i === active ? 'bg-[#A3FF12] text-black' : 'bg-gray-100 text-gray-500'}`}>{i + 1}</span>
                      {s.t}
                    </p>
                    <p className="mt-1.5 lg:mt-2 text-gray-600 sm:text-lg lg:pl-11">{s.d}</p>
                  </li>
                ))}
              </ol>
              <div className="flex gap-1.5 mt-4 lg:hidden" aria-hidden>
                {STORY.map((s, i) => <span key={s.t} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-[#A3FF12]' : 'w-3 bg-gray-200'}`} />)}
              </div>
            </div>
          </div>
          <div className="lg:justify-self-end w-full scale-[.92] sm:scale-100 origin-top">
            <StoryVisual step={active} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 3 — İşletmenin kontrolü sende (büyük panel önizlemesi)        */
/* ------------------------------------------------------------------ */
const WEEK = [
  { w: 'Pzt', n: 14 },
  { w: 'Sal', n: 15 },
  { w: 'Çar', n: 16 },
  { w: 'Per', n: 17 },
  { w: 'Cum', n: 18 },
]
const HOURS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00']
// gün, başlangıç satırı, süre (satır), ad, durum
const APPTS: [number, number, number, string, 'ok' | 'wait' | 'done'][] = [
  [0, 0, 1, 'Saç Kesimi', 'ok'],
  [0, 2, 2, 'Saç + Sakal', 'ok'],
  [1, 1, 1, 'Sakal Tıraşı', 'wait'],
  [1, 3, 1, 'Saç Kesimi', 'ok'],
  [2, 0, 2, 'Saç Boyama', 'ok'],
  [2, 3, 1, 'Sakal Tıraşı', 'wait'],
  [3, 1, 1, 'Saç Kesimi', 'done'],
  [3, 4, 1, 'Saç + Sakal', 'ok'],
  [4, 0, 1, 'Saç Kesimi', 'ok'],
  [4, 2, 1, 'Sakal Tıraşı', 'wait'],
]
const TONE = { ok: 'bg-[#101010] text-white', wait: 'bg-[#A3FF12] text-black', done: 'bg-gray-200 text-gray-600' }
const ROW = 40
const MENU = ['Genel Bakış', 'Randevular', 'Takvim', 'Hizmetler', 'Çalışanlar', 'Saatler']

function Dashboard() {
  return (
    <div className="rounded-3xl bg-white shadow-[0_40px_100px_-30px_rgba(16,16,16,.35),0_0_0_1px_rgba(16,16,16,.07)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
        <span className="w-2.5 h-2.5 rounded-full bg-gray-300" /><span className="w-2.5 h-2.5 rounded-full bg-gray-300" /><span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        <span className="ml-3 text-[11px] text-gray-500 bg-white rounded-md px-3 py-1 border border-gray-100">AKRAN · İşletme paneli</span>
        <span className="ml-auto text-[10px] font-semibold text-gray-500 bg-gray-100 rounded-full px-2 py-1">Örnek ekran</span>
      </div>
      <div className="flex">
        <aside className="hidden md:block w-48 shrink-0 bg-[#101010] text-gray-300 p-4 text-sm">
          <p className="font-black text-white mb-4">AKRAN<span className="text-[#A3FF12]">.</span></p>
          <ul className="space-y-1">
            {MENU.map((x, i) => <li key={x} className={`rounded-lg px-3 py-2 ${i === 2 ? 'bg-white/10 text-[#A3FF12] font-semibold' : ''}`}>{x}</li>)}
          </ul>
        </aside>
        <div className="flex-1 min-w-0 p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[['Bugün', '8', 'randevu'], ['Bekleyen', '3', 'onay bekliyor'], ['Tamamlanan', '4', 'bugün']].map(([a, b, c]) => (
              <div key={a} className="rounded-2xl bg-gray-50 p-3 sm:p-4">
                <p className="text-[11px] sm:text-xs text-gray-500">{a}</p>
                <p className="text-2xl sm:text-3xl font-black text-black leading-tight">{b}</p>
                <p className="text-[11px] text-gray-500 truncate">{c}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm sm:text-base">Haftalık takvim</p>
            <div className="flex gap-3 text-[11px] text-gray-500">
              <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-[#101010]" />Onaylı</span>
              <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-[#A3FF12]" />Bekliyor</span>
              <span className="hidden sm:flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-gray-200" />Tamamlandı</span>
            </div>
          </div>
          <div className="grid grid-cols-[2.6rem_repeat(3,1fr)] sm:grid-cols-[3rem_repeat(5,1fr)] gap-x-2">
            <div />
            {WEEK.map((d, i) => (
              <div key={d.n} className={`text-center pb-2 ${i > 2 ? 'hidden sm:block' : ''}`}>
                <p className="text-[11px] text-gray-500">{d.w}</p>
                <p className={`text-sm font-bold ${i === 2 ? 'inline-grid place-items-center w-7 h-7 rounded-full bg-[#A3FF12]' : ''}`}>{d.n}</p>
              </div>
            ))}
            <div>{HOURS.map((h) => <div key={h} style={{ height: ROW }} className="text-[10px] text-gray-400 -mt-1.5">{h}</div>)}</div>
            {WEEK.map((d, di) => (
              <div key={d.n} className={`relative border-l border-gray-100 ${di > 2 ? 'hidden sm:block' : ''}`} style={{ height: ROW * HOURS.length }}>
                {HOURS.map((h, hi) => <div key={h} className="absolute inset-x-0 border-t border-gray-100" style={{ top: hi * ROW }} />)}
                {APPTS.map((a, ai) => a[0] === di && (
                  <m.div
                    key={ai}
                    initial={{ opacity: 0, scale: 0.85, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.25 + ai * 0.07 }}
                    className={`absolute left-1 right-1 rounded-lg px-2 py-1 text-[10px] sm:text-xs font-semibold leading-tight overflow-hidden ${TONE[a[4]]}`}
                    style={{ top: a[1] * ROW + 2, height: a[2] * ROW - 4 }}
                  >
                    {a[3]}
                  </m.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Callout({ children, className, y }: { children: React.ReactNode; className: string; y?: MotionValue<number> }) {
  return (
    <m.div style={{ y }} className={`absolute z-10 hidden xl:flex whitespace-nowrap items-center gap-2.5 rounded-2xl bg-white pl-2.5 pr-4 py-2.5 text-sm font-semibold shadow-2xl shadow-black/15 ring-1 ring-black/5 ${className}`}>
      {children}
    </m.div>
  )
}

export function Control() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0.05, 0.4], [0.9, 1])
  const lift = useTransform(scrollYProgress, [0.05, 0.4], [60, 0])
  const a = useTransform(scrollYProgress, [0, 1], [70, -70])
  const b = useTransform(scrollYProgress, [0, 1], [-50, 90])
  const c = useTransform(scrollYProgress, [0, 1], [30, -110])

  return (
    <section ref={ref} id="yonetim" className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-white via-[#F2FFD6]/60 to-white">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[60rem] max-w-[140%] h-[30rem] rounded-full bg-[#A3FF12]/20 blur-[130px]" />
      <div className={`${wrap} relative`}>
        <Reveal className="text-center max-w-3xl mx-auto">
          <Eyebrow>İşletmeler için</Eyebrow>
          <h2 className="mt-3 text-[2rem] leading-tight sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717]">İşletmenin kontrolü sende.</h2>
          <p className="mt-5 text-lg text-gray-600">Randevular, takvim, hizmetler ve çalışanlar tek panelde. Onayla, düzenle, takip et.</p>
        </Reveal>

        <div className="relative mt-14 sm:mt-20 max-w-5xl mx-auto">
          <Callout className="right-[calc(100%-1.5rem)] top-24" y={reduce ? undefined : a}>
            <span className="grid place-items-center w-8 h-8 rounded-full bg-[#A3FF12]"><Check /></span>Tek tıkla onayla
          </Callout>
          <Callout className="left-[calc(100%-1.5rem)] top-1/2" y={reduce ? undefined : b}>
            <span className="grid place-items-center w-8 h-8 rounded-full bg-[#101010] text-[#A3FF12] text-lg leading-none">×</span>Çakışma engellendi
          </Callout>
          <Callout className="right-[calc(100%-2.5rem)] bottom-24" y={reduce ? undefined : c}>
            <span className="grid place-items-center w-8 h-8 rounded-full bg-[#A3FF12] text-lg leading-none">+</span>Yeni randevu geldi
          </Callout>
          <m.div style={reduce ? undefined : { scale, y: lift }} className="origin-top will-change-transform">
            <Dashboard />
          </m.div>
        </div>

        <Reveal className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3 text-gray-700 font-medium" delay={0.1}>
          {['Hizmet, süre ve fiyat yönetimi', 'Çalışan ve çalışma saatleri', 'Onayla, tamamla, iptal et'].map((x) => (
            <span key={x} className="inline-flex items-center gap-2"><span className="grid place-items-center w-5 h-5 rounded-full bg-[#A3FF12] text-black"><Check className="w-3 h-3" /></span>{x}</span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 4 — İşletmeye özel bağlantı ve QR                             */
/* ------------------------------------------------------------------ */
export function QrSection() {
  const url = `${SITE_URL}/isletme/makas-berber/`
  const [qr, setQr] = useState('')
  useEffect(() => {
    QRCode.toDataURL(url, { margin: 1, width: 260, color: { dark: '#101010', light: '#ffffff' } }).then(setQr).catch(() => setQr(''))
  }, [url])
  const pretty = url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <section id="qr" className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2 gap-14 lg:gap-20 items-center`}>
        <Reveal x={-30} y={0} className="relative order-2 lg:order-1 mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-8 rounded-[48px] bg-gradient-to-tr from-[#A3FF12]/30 to-transparent blur-2xl" />
          <div className="relative rounded-[28px] bg-white shadow-[0_30px_80px_-24px_rgba(16,16,16,.3),0_0_0_1px_rgba(16,16,16,.06)] overflow-hidden">
            <div className="h-24 bg-gradient-to-br from-[#A3FF12] to-[#d6ff8a]" />
            <div className="p-5 -mt-8">
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-[#101010] text-[#A3FF12] text-2xl font-black ring-4 ring-white">M</span>
              <p className="mt-3 text-lg font-black">Makas Berber</p>
              <p className="text-sm text-gray-500">Kadıköy / İstanbul · Örnek işletme sayfası</p>
              <div className="mt-4 grid gap-2">
                {DEMO_SERVICES.slice(0, 2).map((s) => <div key={s.n} className="flex justify-between rounded-xl bg-gray-50 px-3.5 py-2.5 text-sm"><b>{s.n}</b><span className="text-gray-500">{s.d} · {s.p}</span></div>)}
              </div>
              <div className="mt-4 rounded-xl bg-[#101010] text-white text-center font-bold py-3">Randevu Al</div>
            </div>
          </div>

          <div className="absolute -bottom-10 -right-2 sm:-right-10 w-40 sm:w-48 rotate-[6deg] rounded-3xl bg-white p-3 shadow-2xl shadow-black/25 ring-1 ring-black/5 anim-float" style={{ animationDuration: '9s' }}>
            <div className="relative rounded-2xl overflow-hidden bg-white aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {qr ? <img src={qr} alt="İşletme sayfasına giden örnek QR kod" className="w-full h-full" /> : <div className="w-full h-full bg-gray-100 animate-pulse" />}
              <span aria-hidden className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#A3FF12]/60 to-transparent" style={{ animation: 'scan 2.8s ease-in-out infinite' }} />
            </div>
            <p className="mt-2 text-center text-[11px] font-semibold text-gray-600">Tara, randevu al</p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 min-w-0">
          <Reveal>
            <Eyebrow>Kendi bağlantın, kendi QR kodun</Eyebrow>
            <h2 className="mt-3 text-[2rem] leading-tight sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717]">Müşterilerin sana tek dokunuşla ulaşsın.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full bg-gray-50 ring-1 ring-gray-200 pl-4 pr-2 py-2 text-sm sm:text-base font-semibold text-gray-800">
              <span className="truncate">{pretty}</span>
              <span className="shrink-0 rounded-full bg-[#A3FF12] text-black text-xs font-bold px-2.5 py-1">Örnek</span>
            </p>
          </Reveal>
          <ul className="mt-8 space-y-5">
            {[
              ['Her işletmenin kendi adresi var', 'Bağlantıyı Instagram’a, WhatsApp’a ya da kartvizitine koy.'],
              ['QR kodu indir, yazdır', 'PNG veya SVG olarak indir; dükkânın camına, masaya, broşüre ekle.'],
              ['Doğrudan randevu ekranı', 'Müşteri taradığı anda hizmetlerini görür ve randevu alır.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={0.15 + i * 0.1}>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid place-items-center w-9 h-9 shrink-0 rounded-xl bg-[#A3FF12] text-black font-black">{i + 1}</span>
                  <div><p className="font-bold text-lg">{t}</p><p className="text-gray-600">{d}</p></div>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <Link href="/isletmeler/" className="group mt-9 inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#101010] text-white font-bold hover:-translate-y-0.5 hover:shadow-xl active:scale-[.98] transition-all duration-300">
              Örnek işletme sayfalarına bak <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 5 — Her sektöre uygun (yatay galeri)                          */
/* ------------------------------------------------------------------ */
const ICONS: Record<string, React.ReactNode> = {
  berber: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" /></>,
  kuafor: <><circle cx="10" cy="9" r="6" /><path d="M14.5 13.5 20 20M7.5 7.5a3.5 3.5 0 0 1 3-1.5" /></>,
  'guzellik-merkezi': <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" /></>,
  'nail-art': <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  'spa-masaj': <><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" /><path d="M5 19c2-5 5-8 9-10" /></>,
  'oto-yikama': <><path d="M5 16l1.5-5a2 2 0 0 1 1.9-1.4h7.2a2 2 0 0 1 1.9 1.4L19 16" /><rect x="3" y="16" width="18" height="4" rx="1.5" /><path d="M7.5 18h.01M16.5 18h.01" /></>,
  'oto-bakim': <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
  'spor-egitmeni': <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />,
  'fotograf-studyosu': <><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  danismanlik: <path d="M4 5h16v11H9l-5 4z" />,
  'ozel-ders': <path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13" />,
}
const TAG: Record<string, string> = {
  berber: 'Koltuk başına takvim',
  kuafor: 'Uzun hizmetler, doğru süre',
  'guzellik-merkezi': 'Uzman bazlı randevu',
  'nail-art': 'Süreye göre planlama',
  'spa-masaj': 'Seans seans düzen',
  'oto-yikama': 'Yoğunluğu saatlere yay',
  'oto-bakim': 'Atölye kapasitesi',
  'spor-egitmeni': 'Birebir antrenman',
  'fotograf-studyosu': 'Çakışmayan çekimler',
  danismanlik: 'Görüşme takvimi',
  'ozel-ders': 'Ders saatleri',
}
const TINT = [
  'from-[#A3FF12]/40 to-white', 'from-gray-200 to-white', 'from-[#d9ff8f]/60 to-white', 'from-[#101010] to-[#2a2a2a] text-white',
]

function SectorCard({ s, i, hidden }: { s: (typeof SECTORS)[number]; i: number; hidden?: boolean }) {
  const dark = i % 4 === 3
  return (
    <Link
      href={`/sektorler/${s.slug}/`}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={`group relative flex flex-col justify-between shrink-0 w-[15.5rem] sm:w-72 h-72 sm:h-80 rounded-[28px] p-6 bg-gradient-to-br ${TINT[i % 4]} ring-1 ring-black/5 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={`w-24 h-24 sm:w-28 sm:h-28 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${dark ? 'text-[#A3FF12]' : 'text-[#101010]'}`}>
        {ICONS[s.slug] ?? ICONS['guzellik-merkezi']}
      </svg>
      <div>
        <p className={`text-xl font-black leading-tight ${dark ? 'text-white' : 'text-black'}`}>{s.name}</p>
        <p className={`mt-1 text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{TAG[s.slug] ?? 'Online randevu'}</p>
      </div>
    </Link>
  )
}

export function Sectors() {
  return (
    <section id="sektorler" className="relative py-24 sm:py-32 bg-gradient-to-b from-white via-[#F7FFE8] to-white overflow-hidden">
      <div className={wrap}>
        <Reveal className="max-w-3xl">
          <Eyebrow>Sektörler</Eyebrow>
          <h2 className="mt-3 text-[2rem] leading-tight sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717]">Her sektöre uygun.</h2>
          <p className="mt-5 text-lg text-gray-600">Berberden kuaföre, güzellik merkezinden oto yıkamaya: randevuyla çalışan her işletme için.</p>
        </Reveal>
      </div>
      <div className="marquee relative mt-12 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]" aria-label="Desteklenen sektörler">
        <div className="marquee-track gap-5 pr-5 py-4">
          {SECTORS.map((s, i) => <SectorCard key={s.slug} s={s} i={i} />)}
          {SECTORS.map((s, i) => <SectorCard key={s.slug + '-2'} s={s} i={i} hidden />)}
        </div>
      </div>
      <div className={`${wrap} mt-6`}>
        <Link href="/sektorler/" className="font-semibold underline underline-offset-4 decoration-[#A3FF12] decoration-4 hover:decoration-black transition-colors">Tüm sektörleri gör</Link>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 6 — Neden AKRAN?                                              */
/* ------------------------------------------------------------------ */
function VisualClash() {
  return (
    <div className="space-y-3 w-full max-w-xs">
      <div className="rounded-2xl bg-[#101010] text-white px-4 py-3 flex justify-between text-sm font-semibold"><span>14:00 · Saç Kesimi</span><span className="text-[#A3FF12]">Onaylı</span></div>
      <div className="rounded-2xl bg-white ring-2 ring-dashed ring-gray-300 px-4 py-3 flex justify-between text-sm text-gray-500"><span>14:00 · İkinci randevu</span><span className="font-bold text-black">✕ Engellendi</span></div>
      <div className="rounded-2xl bg-[#A3FF12] text-black px-4 py-3 flex justify-between text-sm font-bold"><span>14:30 · Boş saat</span><span>Seçilebilir</span></div>
    </div>
  )
}
function VisualDevices() {
  return (
    <div className="relative w-full max-w-xs h-48">
      <div className="absolute left-0 top-2 w-52 h-36 rounded-xl bg-white ring-2 ring-[#101010] p-2"><div className="h-full rounded-md bg-gray-50 grid content-start gap-1.5 p-2"><i className="h-2 w-1/2 rounded bg-[#A3FF12]" /><i className="h-2 rounded bg-gray-200" /><i className="h-2 w-4/5 rounded bg-gray-200" /></div></div>
      <div className="absolute left-12 bottom-0 w-60 h-2.5 rounded-b-xl bg-[#101010]" />
      <div className="absolute right-2 bottom-0 w-20 h-40 rounded-2xl bg-white ring-2 ring-[#101010] p-1.5 shadow-xl"><div className="h-full rounded-xl bg-[#A3FF12]/40 grid content-start gap-1.5 p-2"><i className="h-2 w-1/2 rounded bg-black/70" /><i className="h-2 rounded bg-white" /><i className="h-2 rounded bg-white" /></div></div>
    </div>
  )
}
function VisualSync() {
  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-5 text-xs sm:text-sm font-bold">
      <span className="rounded-2xl bg-white ring-1 ring-gray-200 px-3 sm:px-4 py-3 shadow-sm">Web</span>
      <span className="relative h-0.5 w-5 sm:w-12 bg-[#A3FF12]"><i className="absolute -top-1 left-0 w-2.5 h-2.5 rounded-full bg-[#101010]" style={{ animation: 'sync 2.4s ease-in-out infinite' }} /></span>
      <span className="rounded-2xl bg-[#101010] text-[#A3FF12] px-3 sm:px-4 py-3 shadow-lg">Aynı veri</span>
      <span className="relative h-0.5 w-5 sm:w-12 bg-[#A3FF12]"><i className="absolute -top-1 right-0 w-2.5 h-2.5 rounded-full bg-[#101010]" style={{ animation: 'sync 2.4s ease-in-out infinite reverse' }} /></span>
      <span className="rounded-2xl bg-white ring-1 ring-gray-200 px-3 sm:px-4 py-3 shadow-sm">Android</span>
    </div>
  )
}
function VisualSecure() {
  return (
    <div className="flex items-center gap-5">
      <span className="grid place-items-center w-24 h-24 rounded-[28px] bg-[#101010] text-[#A3FF12] shadow-2xl">
        <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></svg>
      </span>
      <ul className="space-y-2 text-sm font-semibold">
        <li className="rounded-xl bg-white ring-1 ring-gray-200 px-3 py-2">Müşteri: kendi randevuları</li>
        <li className="rounded-xl bg-white ring-1 ring-gray-200 px-3 py-2">İşletme: kendi verisi</li>
      </ul>
    </div>
  )
}

const WHY = [
  { t: 'Çakışma yok.', d: 'Aynı çalışana aynı saatte iki randevu veritabanı tarafından engellenir.', v: <VisualClash /> },
  { t: 'Her cihazda.', d: 'Telefon, tablet ve bilgisayar tarayıcısında uygulama indirmeden çalışır.', v: <VisualDevices /> },
  { t: 'Web ve Android.', d: 'Web sitesi ve Android uygulaması aynı veritabanını kullanır.', v: <VisualSync /> },
  { t: 'Güvenli veri.', d: 'Her kullanıcı yalnızca yetkili olduğu veriyi görür.', v: <VisualSecure /> },
]

export function Why() {
  return (
    <section id="neden" className="relative py-24 sm:py-32 bg-white">
      <div className={wrap}>
        <Reveal className="max-w-3xl">
          <Eyebrow>Avantajlar</Eyebrow>
          <h2 className="mt-3 text-[2rem] leading-tight sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717]">Neden AKRAN?</h2>
        </Reveal>
        <div className="mt-16 sm:mt-24 space-y-20 sm:space-y-32">
          {WHY.map((w, i) => (
            <div key={w.t} className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 gap-8 md:gap-16 items-center">
              <Reveal x={i % 2 ? 30 : -30} y={0} className={i % 2 ? 'md:order-2' : ''}>
                <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[#A3FF12] text-black font-black text-lg">{i + 1}</span>
                <h3 className="mt-5 text-4xl sm:text-6xl font-black tracking-tight text-[#171717]">{w.t}</h3>
                <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-md">{w.d}</p>
              </Reveal>
              <Reveal x={i % 2 ? -30 : 30} y={0} delay={0.1} className={i % 2 ? 'md:order-1' : ''}>
                <div className="rounded-[32px] bg-gradient-to-br from-[#F2FFD6] via-white to-gray-50 ring-1 ring-black/5 min-h-[15rem] grid place-items-center p-5 sm:p-10 overflow-hidden">{w.v}</div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 7 — Sıkça sorulan sorular (animasyonlu akordeon)              */
/* ------------------------------------------------------------------ */
export function FaqSection() {
  const [open, setOpen] = useState(0)
  const list = FAQ.slice(0, 6)
  return (
    <section id="sss" className="relative py-24 sm:py-32 bg-gradient-to-b from-white to-[#F7FFE8]">
      <div className={`${wrap} grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-20`}>
        <Reveal>
          <Eyebrow>SSS</Eyebrow>
          <h2 className="mt-3 text-[2rem] leading-tight sm:text-5xl font-black tracking-tight text-[#171717]">Merak ettiklerin.</h2>
          <p className="mt-4 text-gray-600 text-lg">Aklına takılan başka bir şey varsa soru sayfasına göz at.</p>
          <Link href="/sss/" className="mt-6 inline-block font-semibold underline underline-offset-4 decoration-[#A3FF12] decoration-4 hover:decoration-black transition-colors">Tüm sorular</Link>
        </Reveal>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {list.map((f, i) => {
            const on = open === i
            return (
              <Reveal key={f.q} delay={i * 0.05} y={16}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? -1 : i)} className="w-full flex items-center justify-between gap-6 py-5 text-left text-lg sm:text-xl font-bold text-black hover:text-gray-700">
                    {f.q}
                    <span className={`relative shrink-0 w-8 h-8 rounded-full transition-colors duration-300 ${on ? 'bg-[#A3FF12]' : 'bg-gray-100'}`}>
                      <i className="absolute left-2 right-2 top-1/2 h-0.5 -mt-px bg-black rounded" />
                      <i className={`absolute top-2 bottom-2 left-1/2 w-0.5 -ml-px bg-black rounded transition-transform duration-300 ${on ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden"><p className={`pb-6 pr-12 text-gray-600 leading-relaxed transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}>{f.a}</p></div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* BÖLÜM 8 — Kapanış                                                   */
/* ------------------------------------------------------------------ */
export function Closing() {
  return (
    <section id="basla" className="relative overflow-hidden py-28 sm:py-40 bg-gradient-to-b from-[#F7FFE8] via-[#EDFFC2] to-[#F7FFE8]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="anim-float absolute -top-20 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#A3FF12]/40 blur-[110px]" />
        <div className="anim-float absolute -bottom-32 right-1/4 w-[26rem] h-[26rem] rounded-full bg-[#A3FF12]/30 blur-[120px]" style={{ animationDelay: '-8s' }} />
      </div>
      <div className={`${wrap} relative text-center`}>
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-[2.3rem] leading-[1.08] sm:text-6xl lg:text-7xl font-black tracking-tight text-[#171717]">Zamanını AKRAN ile yönetmeye başla.</h2>
          <p className="mt-6 text-lg sm:text-xl text-gray-700">Şu anda tamamen ücretsiz. Kurulum yok, uygulama indirmek yok.</p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/login/#kayit" className="group inline-flex items-center justify-center gap-2 px-9 py-4 rounded-2xl bg-[#101010] text-white text-lg font-bold hover:-translate-y-0.5 hover:shadow-2xl active:scale-[.98] transition-all duration-300">
            Ücretsiz Başla <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <Link href="/isletmeler/" className="inline-flex items-center justify-center px-9 py-4 rounded-2xl bg-white text-black text-lg font-bold ring-1 ring-black/10 hover:-translate-y-0.5 hover:shadow-2xl active:scale-[.98] transition-all duration-300">
            Randevu Al
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
