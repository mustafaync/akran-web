'use client'

// Müşteri ekranları: işletmeler, işletme detayı, randevu alma, randevularım
import { PublicUser } from '@/lib/auth'
import {
  dayName,
  findNextAvailableDay,
  formatDateLong,
  formatDateShort,
  getAvailableTimes,
  getCurrentMinutes,
  getNextDays,
  getTimeSlots,
  getTodayKey,
  isBusinessOpen,
  shortDayName,
  sortAppointments,
  suggestAlternativeTimes,
} from '@/lib/booking'
import {
  Business,
  BookingError,
  createAppointment,
  getAppointments,
  getActiveBusinesses,
  getServices,
  Service,
  updateAppointmentStatus,
} from '@/lib/store'
import { useEffect, useMemo, useState } from 'react'
import { AppointmentCard, btnDanger, btnOutline, btnPrimary, Card, Chip, Empty, inputClass, useL } from './ui'

const CATEGORIES = ['Berber', 'Kuaför', 'Güzellik Salonu']

export function BusinessBrowser({ user, onBooked }: { user: PublicUser; onBooked: () => void }) {
  const { L } = useL()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [business, setBusiness] = useState<Business | null>(null)
  const [service, setService] = useState<Service | null>(null)
  const businesses = useMemo(() => getActiveBusinesses(), [])

  // İşletme sayfasından gelen /panel/?isletme=ID bağlantısında işletme otomatik açılır
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('isletme')
    const found = id ? businesses.find((b) => b.id === id) : null
    if (found) setBusiness(found)
  }, [businesses])

  if (business && service) {
    return (
      <BookingView
        user={user}
        business={business}
        service={service}
        onBack={() => setService(null)}
        onBooked={() => {
          setService(null)
          setBusiness(null)
          onBooked()
        }}
      />
    )
  }
  if (business) {
    return <BusinessDetail business={business} onBack={() => setBusiness(null)} onSelect={setService} />
  }

  const q = search.trim().toLocaleLowerCase('tr')
  const list = businesses.filter(
    (b) =>
      (!category || b.category === category) &&
      (!q || b.name.toLocaleLowerCase('tr').includes(q) || b.address.toLocaleLowerCase('tr').includes(q))
  )

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">{L(`Merhaba, ${user.name.split(' ')[0]}`, `Hello, ${user.name.split(' ')[0]}`)}</h2>
      <p className="text-gray-600 mb-5">{L('Hangi hizmet için randevu almak istersiniz?', 'Which service would you like to book?')}</p>
      <input
        className={`${inputClass} mb-4`}
        placeholder={L('İşletme veya semt ara', 'Search business or district')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex flex-wrap gap-2 mb-6">
        <Chip active={category === ''} onClick={() => setCategory('')}>{L('Tümü', 'All')}</Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)}>{c}</Chip>
        ))}
      </div>
      {list.length === 0 ? (
        <Empty>{L('Aramanıza uygun işletme bulunamadı.', 'No businesses match your search.')}</Empty>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {list.map((b) => (
            <button
              key={b.id}
              onClick={() => setBusiness(b)}
              className="text-left bg-white rounded-xl border border-gray-200 p-5 hover:border-akran-500 hover:shadow-md transition"
            >
              <p className="text-lg font-bold text-gray-900">{b.name}</p>
              <p className="text-sm font-semibold text-akran-600 mb-2">{b.category}</p>
              <p className="text-sm text-gray-600">{b.address}</p>
              <p className="text-sm text-gray-600 mt-2">
                ⭐ {b.rating} · 🕒 {b.workingHours.start} - {b.workingHours.end}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function BusinessDetail({ business, onBack, onSelect }: { business: Business; onBack: () => void; onSelect: (s: Service) => void }) {
  const { L, tr } = useL()
  const services = getServices(business.id)
  return (
    <div>
      <button onClick={onBack} className="text-akran-700 font-semibold mb-4 hover:underline">← {L('İşletmeler', 'Businesses')}</button>
      <div className="grid lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 h-fit">
          <h2 className="text-2xl font-bold text-gray-900">{business.name}</h2>
          <p className="font-semibold text-akran-600 mb-3">{business.category}</p>
          <p className="text-gray-600 mb-4">{business.description}</p>
          <div className="text-sm text-gray-700 space-y-1.5">
            <p>📍 {business.address}</p>
            <p>📞 {business.phone}</p>
            <p>🕒 {business.workingHours.start} - {business.workingHours.end}</p>
            <p>📅 {business.workingHours.days.map((d) => dayName(d, tr)).join(', ')}</p>
            <p>👥 {business.employees.map((e) => e.name).join(', ')}</p>
          </div>
        </Card>
        <div className="lg:col-span-3">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{L('Hizmetler', 'Services')}</h3>
          <div className="space-y-3">
            {services.map((s) => (
              <Card key={s.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-gray-900">{s.name}</p>
                  <p className="text-sm text-gray-600">{s.duration} {L('dk', 'min')} · {s.price} ₺</p>
                </div>
                <button className={btnPrimary} onClick={() => onSelect(s)}>{L('Randevu Al', 'Book')}</button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function BookingView({
  user, business, service, onBack, onBooked,
}: {
  user: PublicUser
  business: Business
  service: Service
  onBack: () => void
  onBooked: () => void
}) {
  const { L, tr } = useL()
  const days = useMemo(() => getNextDays(14), [])
  // Çalışanın hizmet listesi varsa yalnızca o hizmeti verenler gösterilir
  const staff = business.employees.filter((e) => !e.serviceIds || e.serviceIds.length === 0 || e.serviceIds.includes(service.id))
  const staffList = staff.length > 0 ? staff : business.employees
  const [employeeId, setEmployeeId] = useState(staffList[0].id)
  const [date, setDate] = useState(() => days.find((d) => isBusinessOpen(business.workingHours, d)) || days[0])
  const [time, setTime] = useState('')
  const [suggestion, setSuggestion] = useState<string[]>([])
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0) // randevular değişince saatleri yeniden hesaplamak için

  const options = useMemo(
    () => ({
      workingHours: business.workingHours,
      serviceDuration: service.duration,
      employeeId,
      date,
      appointments: getAppointments(),
      todayKey: getTodayKey(),
      currentMinutes: getCurrentMinutes(),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [business, service, employeeId, date, version]
  )
  const slots = getTimeSlots(options)
  const available = getAvailableTimes(options)
  const next = available.length === 0 ? findNextAvailableDay(options) : null
  const employee = staffList.find((e) => e.id === employeeId)!

  const choose = (t: string, full: boolean) => {
    setError('')
    if (full) {
      setTime('')
      setSuggestion(suggestAlternativeTimes(available, t))
    } else {
      setTime(t)
      setSuggestion([])
    }
  }

  const confirm = async () => {
    try {
      await createAppointment({ customer: user, business, service, employee, date, startTime: time })
      window.alert(L('Randevu talebiniz alındı. İşletme onayladığında durumu "Onaylandı" olacaktır.', 'Your booking request was received. It will show as "Approved" once the business confirms it.'))
      onBooked()
    } catch (e) {
      const code = e instanceof BookingError ? e.code : 'conflict'
      setError(
        code === 'closed' ? L('İşletme seçilen gün kapalıdır.', 'The business is closed on that day.')
          : code === 'past' ? L('Geçmiş bir saate randevu alınamaz.', 'You cannot book a past time.')
            : L('Bu saat az önce doldu. Lütfen başka bir saat seçin.', 'This time was just taken. Please choose another time.')
      )
      setTime('')
      setVersion((v) => v + 1)
    }
  }

  return (
    <div>
      <button onClick={onBack} className="text-akran-700 font-semibold mb-4 hover:underline">← {business.name}</button>
      <Card className="mb-5 bg-akran-50 border-akran-200">
        <p className="font-bold text-gray-900 text-lg">{business.name}</p>
        <p className="text-akran-700 font-semibold">{service.name} · {service.duration} {L('dk', 'min')} · {service.price} ₺</p>
      </Card>

      <h3 className="font-bold text-gray-900 mb-2">1. {L('Çalışan seçin', 'Choose staff')}</h3>
      <div className="flex flex-wrap gap-2 mb-6">
        {staffList.map((e) => (
          <Chip key={e.id} active={e.id === employeeId} onClick={() => { setEmployeeId(e.id); setTime(''); setSuggestion([]) }}>{e.name}</Chip>
        ))}
      </div>

      <h3 className="font-bold text-gray-900 mb-2">2. {L('Tarih seçin', 'Choose date')}</h3>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {days.map((d) => {
          const open = isBusinessOpen(business.workingHours, d)
          const active = d === date
          return (
            <button
              key={d}
              data-date={d}
              onClick={() => { setDate(d); setTime(''); setSuggestion([]); setError('') }}
              className={`flex-shrink-0 w-16 py-2 rounded-xl border text-center transition ${
                active ? 'bg-akran-600 border-akran-600 text-white' : 'bg-white border-gray-200 hover:border-akran-500'
              }`}
            >
              <span className={`block text-xs ${active ? 'text-white' : 'text-gray-500'}`}>{shortDayName(d, tr)}</span>
              <span className="block font-bold text-sm">{formatDateShort(d, tr)}</span>
              {!open && <span className={`block text-[10px] ${active ? 'text-white' : 'text-red-500'}`}>{L('Kapalı', 'Closed')}</span>}
            </button>
          )
        })}
      </div>

      <h3 className="font-bold text-gray-900 mb-2">3. {L('Saat seçin', 'Choose time')}</h3>
      {suggestion.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
          <p className="font-semibold text-amber-900 mb-2">{L('Bu saat dolu. Size en yakın boş saatler:', 'This time is taken. Nearest free times:')}</p>
          <div className="flex flex-wrap gap-2">
            {suggestion.map((t) => (
              <button key={t} onClick={() => choose(t, false)} className="px-4 py-1.5 rounded-full bg-white border border-amber-300 font-semibold hover:bg-amber-100">{t}</button>
            ))}
          </div>
        </div>
      )}
      {slots.length === 0 || available.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4">
          <p className="text-gray-700 mb-2">
            {slots.length === 0 ? L('İşletme bu gün kapalıdır.', 'The business is closed on this day.') : L('Bu günde boş saat kalmadı.', 'No free times left on this day.')}
          </p>
          {next && (
            <button className={btnOutline} onClick={() => { setDate(next.date); setTime(next.firstTime); setSuggestion([]) }}>
              {L('İlk uygun zaman', 'First available')}: {formatDateLong(next.date, tr)} {next.firstTime}
            </button>
          )}
        </div>
      ) : null}
      {slots.length > 0 && (
        <>
          <div className="flex gap-4 text-xs text-gray-500 mb-2">
            <span>⬜ {L('Boş', 'Free')}</span><span>🟩 {L('Seçili', 'Selected')}</span><span>▫️ {L('Dolu / Geçmiş', 'Taken / Past')}</span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 mb-6">
            {slots.map((s) => {
              const selected = s.time === time
              const disabled = s.reason === 'past'
              return (
                <button
                  key={s.time}
                  data-slot={s.time}
                  data-state={s.reason || 'free'}
                  disabled={disabled}
                  onClick={() => choose(s.time, s.reason === 'full')}
                  className={`py-2 rounded-lg border text-sm font-semibold transition ${
                    selected ? 'bg-akran-600 border-akran-600 text-white'
                      : s.available ? 'bg-white border-gray-200 hover:border-akran-500'
                        : 'bg-gray-100 border-gray-200 text-gray-400 line-through cursor-not-allowed'
                  }`}
                >
                  {s.time}
                </button>
              )
            })}
          </div>
        </>
      )}

      {error && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 mb-4">{error}</p>}

      <Card className="sticky bottom-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
        <p className="text-gray-700">
          {time
            ? <>✅ <b>{formatDateLong(date, tr)}, {time}</b> · {employee.name}</>
            : L('Lütfen boş bir saat seçin.', 'Please choose a free time.')}
        </p>
        <button className={btnPrimary} disabled={!time} onClick={confirm}>{L('Randevuyu Onayla', 'Confirm Booking')}</button>
      </Card>
    </div>
  )
}

export function MyAppointments({ user }: { user: PublicUser }) {
  const { L } = useL()
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')
  const [version, setVersion] = useState(0)
  const today = getTodayKey()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mine = useMemo(() => sortAppointments(getAppointments().filter((a) => a.customerId === user.id)), [user.id, version])
  const upcoming = mine.filter((a) => (a.status === 'pending' || a.status === 'approved') && a.date >= today)
  const past = mine.filter((a) => !upcoming.includes(a)).reverse()
  const list = tab === 'upcoming' ? upcoming : past

  const cancel = async (id: string) => {
    if (!window.confirm(L('Randevuyu iptal etmek istediğinize emin misiniz?', 'Are you sure you want to cancel this booking?'))) return
    await updateAppointmentStatus(id, 'cancelled')
    setVersion((v) => v + 1)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Randevularım', 'My Appointments')}</h2>
      <div className="flex gap-2 mb-5">
        <Chip active={tab === 'upcoming'} onClick={() => setTab('upcoming')}>{L('Yaklaşan', 'Upcoming')} ({upcoming.length})</Chip>
        <Chip active={tab === 'past'} onClick={() => setTab('past')}>{L('Geçmiş / İptal', 'Past / Cancelled')} ({past.length})</Chip>
      </div>
      {list.length === 0 ? (
        <Empty>{tab === 'upcoming' ? L('Yaklaşan randevunuz yok.', 'You have no upcoming appointments.') : L('Geçmiş randevu yok.', 'No past appointments.')}</Empty>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {list.map((a) => (
            <AppointmentCard
              key={a.id}
              item={a}
              actions={tab === 'upcoming' ? <button className={btnDanger} onClick={() => cancel(a.id)}>{L('İptal Et', 'Cancel')}</button> : undefined}
            />
          ))}
        </div>
      )}
    </div>
  )
}
