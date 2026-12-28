import Link from 'next/link'
import { BookingDemo } from '@/components/home/booking-demo'

function Arrow() {
  return (
    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M4 10h11m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-28 sm:pt-32 pb-20 sm:pb-28 min-h-[92svh] flex items-center">
      {/* hafif yeşil ışık efektleri */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="anim-float absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full bg-[#A3FF12]/25 blur-[110px]" />
        <div className="anim-float absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#A3FF12]/20 blur-[120px]" style={{ animationDelay: '-6s' }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_.95fr] gap-14 lg:gap-10 items-center">
        <div>
          <p className="anim-rise inline-flex items-center gap-2 text-sm font-semibold text-black bg-[#A3FF12]/25 ring-1 ring-[#A3FF12]/60 px-3.5 py-1.5 rounded-full" style={{ animationDelay: '.05s' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-black" /> Akıllı Kolay Randevu
          </p>

          <h1 className="anim-rise mt-6 text-[2.15rem] min-[400px]:text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-[4.6rem] font-black tracking-tight text-[#171717]" style={{ animationDelay: '.15s' }}>
            Randevularını yönet,{' '}
            <span className="relative inline-block whitespace-nowrap">
              zamanını kazan.
              <svg aria-hidden className="absolute left-0 -bottom-2 sm:-bottom-3 w-full h-3 sm:h-4" viewBox="0 0 300 14" preserveAspectRatio="none" fill="none">
                <path className="anim-draw" pathLength={1} d="M3 9.5C55 3 130 2.5 190 5.5c40 2 75 3.5 107 1.5" stroke="#A3FF12" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="anim-rise mt-8 text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed" style={{ animationDelay: '.3s' }}>
            AKRAN ile işletmeni dijitalleştir, müşterilerinin günün her saatinde kolayca randevu almasını sağla. Şu anda tamamen ücretsiz.
          </p>

          <div className="anim-rise mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:items-center" style={{ animationDelay: '.45s' }}>
            <Link href="/isletmeler/" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#A3FF12] text-black font-bold shadow-lg shadow-lime-400/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-lime-400/40 active:scale-[.98] transition-all duration-300">
              Randevu Al <Arrow />
            </Link>
            <Link href="/login/#kayit" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#101010] text-white font-bold hover:-translate-y-0.5 hover:bg-black hover:shadow-xl active:scale-[.98] transition-all duration-300">
              İşletmemi Ekle <Arrow />
            </Link>
            <Link href="/demo/" className="group inline-flex items-center justify-center gap-1.5 px-3 py-3.5 font-semibold text-gray-800 hover:text-black underline-offset-4 hover:underline">
              Canlı Demoyu İncele <Arrow />
            </Link>
          </div>
        </div>

        <div className="anim-rise relative lg:pl-6" style={{ animationDelay: '.35s' }}>
          <div aria-hidden className="absolute -inset-6 rounded-[44px] bg-gradient-to-br from-[#A3FF12]/30 via-transparent to-transparent blur-2xl" />
          <BookingDemo className="max-w-md mx-auto lg:max-w-none" />
        </div>
      </div>

      <a href="#nasil" aria-label="Aşağı kaydır" className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-gray-500 hover:text-black">
        Keşfet
        <span className="anim-cue w-5 h-8 rounded-full border-2 border-gray-300 grid place-items-start justify-center pt-1.5"><span className="w-1 h-1.5 rounded-full bg-gray-500" /></span>
      </a>
    </section>
  )
}
