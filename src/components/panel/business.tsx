'use client'

// İşletme ekranları: gelen randevular, günlük takvim, hizmetler, çalışma saatleri
import {
  addDays,
  AppointmentStatus,
  dayName,
  formatDateLong,
  getTodayKey,
  minutesToTime,
  sortAppointments,
  timeToMinutes,
} from '@/lib/booking'
import { Business, deleteService, getAppointments, getServices, saveService, Service, updateAppointmentStatus, updateWorkingHours } from '@/lib/store'
import { FormEvent, useMemo, useState } from 'react'
import { AppointmentCard, btnDanger, btnOutline, btnPrimary, Card, Chip, Empty, inputClass, StatusBadge, useL } from './ui'

export function BusinessAppointments({ business }: { business: Business }) {
  const { L } = useL()
  const [filter, setFilter] = useState<AppointmentStatus | 'all'>('pending')
  const [version, setVersion] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const all = useMemo(() => sortAppointments(getAppointments().filter((a) => a.businessId === business.id)), [business.id, version])
  const count = (s: AppointmentStatus) => all.filter((a) => a.status === s).length
  const list = filter === 'all' ? all : all.filter((a) => a.status === filter)

  const change = (id: string, status: AppointmentStatus) => {
    if (status === 'cancelled' && !window.confirm(L('Randevu iptal edilsin mi?', 'Cancel this appointment?'))) return
    updateAppointmentStatus(id, status, 'business')
    setVersion((v) => v + 1)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Gelen Randevular', 'Incoming Appointments')}</h2>
      <div className="flex flex-wrap gap-2 mb-5">
        <Chip active={filter === 'pending'} onClick={() => setFilter('pending')}>{L('Onay bekleyen', 'Pending')} ({count('pending')})</Chip>
        <Chip active={filter === 'approved'} onClick={() => setFilter('approved')}>{L('Onaylanan', 'Approved')} ({count('approved')})</Chip>
        <Chip active={filter === 'cancelled'} onClick={() => setFilter('cancelled')}>{L('İptal', 'Cancelled')} ({count('cancelled')})</Chip>
        <Chip active={filter === 'all'} onClick={() => setFilter('all')}>{L('Tümü', 'All')} ({all.length})</Chip>
      </div>
      {list.length === 0 ? (
        <Empty>{L('Bu grupta randevu yok.', 'No appointments in this group.')}</Empty>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {list.map((a) => (
            <AppointmentCard
              key={a.id}
              item={a}
              showCustomer
              actions={
                a.status === 'cancelled' ? undefined : (
                  <>
                    {a.status === 'pending' && <button className={btnPrimary} onClick={() => change(a.id, 'approved')}>{L('Onayla', 'Approve')}</button>}
                    <button className={btnDanger} onClick={() => change(a.id, 'cancelled')}>{L('İptal Et', 'Cancel')}</button>
                  </>
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function BusinessCalendar({ business }: { business: Business }) {
  const { L, tr } = useL()
  const today = getTodayKey()
  const [date, setDate] = useState(today)
  const dayItems = sortAppointments(getAppointments().filter((a) => a.businessId === business.id && a.date === date && a.status !== 'cancelled'))

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Günlük Takvim', 'Daily Calendar')}</h2>
      <Card className="flex items-center justify-between gap-3 mb-4">
        <button aria-label={L('Önceki gün', 'Previous day')} className={btnOutline} onClick={() => setDate(addDays(date, -1))}>←</button>
        <div className="text-center">
          <p className="font-bold text-gray-900">{formatDateLong(date, tr)}</p>
          {date !== today && <button className="text-sm text-akran-600 font-semibold hover:underline" onClick={() => setDate(today)}>{L('Bugüne dön', 'Back to today')}</button>}
        </div>
        <button aria-label={L('Sonraki gün', 'Next day')} className={btnOutline} onClick={() => setDate(addDays(date, 1))}>→</button>
      </Card>
      <p className="text-sm text-gray-600 mb-4">
        {L('Çalışma saatleri', 'Working hours')}: {business.workingHours.start} - {business.workingHours.end} · <b>{dayItems.length} {L('randevu', 'appointments')}</b>
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {business.employees.map((e) => {
          const items = dayItems.filter((a) => a.employeeId === e.id)
          return (
            <Card key={e.id}>
              <p className="font-bold text-gray-900 mb-3">👤 {e.name}</p>
              {items.length === 0 ? (
                <p className="text-sm text-gray-500">{L('Bu gün randevu yok.', 'No appointments on this day.')}</p>
              ) : (
                <div className="space-y-2">
                  {items.map((a) => (
                    <div key={a.id} className={`flex gap-3 rounded-lg p-3 border-l-4 ${a.status === 'approved' ? 'bg-akran-50 border-akran-500' : 'bg-amber-50 border-amber-400'}`}>
                      <div className="text-sm font-bold text-gray-900 w-24 flex-shrink-0">{a.startTime} - {a.endTime}</div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900">{a.customerName}</p>
                        <p className="text-sm text-gray-600 mb-1">{a.serviceName}</p>
                        <StatusBadge status={a.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}

const DURATIONS = [15, 30, 45, 60, 90, 120]

export function BusinessServices({ business }: { business: Business }) {
  const { L } = useL()
  const [version, setVersion] = useState(0)
  const [editing, setEditing] = useState<Service | 'new' | null>(null)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const services = useMemo(() => getServices(business.id), [business.id, version])

  if (editing) {
    return <ServiceForm business={business} service={editing === 'new' ? null : editing} onDone={() => { setEditing(null); setVersion((v) => v + 1) }} />
  }

  const remove = (s: Service) => {
    if (!window.confirm(L(`"${s.name}" hizmeti silinsin mi?`, `Delete the service "${s.name}"?`))) return
    deleteService(s.id)
    setVersion((v) => v + 1)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-2xl font-bold text-gray-900">{L('Hizmetler', 'Services')}</h2>
        <button className={btnPrimary} onClick={() => setEditing('new')}>+ {L('Yeni Hizmet Ekle', 'Add New Service')}</button>
      </div>
      {services.length === 0 ? (
        <Empty>{L('Henüz hizmet eklenmemiş.', 'No services yet.')}</Empty>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {services.map((s) => (
            <Card key={s.id} className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-gray-900">{s.name}</p>
                <p className="text-sm text-gray-600">{s.duration} {L('dakika', 'minutes')} · {s.price} ₺</p>
              </div>
              <div className="flex gap-2">
                <button aria-label={`${s.name} ${L('düzenle', 'edit')}`} className={btnOutline} onClick={() => setEditing(s)}>{L('Düzenle', 'Edit')}</button>
                <button aria-label={`${s.name} ${L('sil', 'delete')}`} className={btnDanger} onClick={() => remove(s)}>{L('Sil', 'Delete')}</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function ServiceForm({ business, service, onDone }: { business: Business; service: Service | null; onDone: () => void }) {
  const { L } = useL()
  const [name, setName] = useState(service?.name || '')
  const [duration, setDuration] = useState(service?.duration || 30)
  const [price, setPrice] = useState(service ? String(service.price) : '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (name.trim().length < 2) err.name = L('Hizmet adı en az 2 karakter olmalı.', 'Service name must be at least 2 characters.')
    const p = Number(price.replace(',', '.'))
    if (!price || isNaN(p) || p <= 0) err.price = L('Geçerli bir fiyat girin.', 'Enter a valid price.')
    setErrors(err)
    if (Object.keys(err).length) return
    saveService({ id: service?.id, businessId: business.id, name: name.trim(), duration, price: p })
    onDone()
  }

  return (
    <form onSubmit={submit} noValidate className="max-w-lg">
      <button type="button" onClick={onDone} className="text-akran-700 font-semibold mb-4 hover:underline">← {L('Hizmetler', 'Services')}</button>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{service ? L('Hizmeti Düzenle', 'Edit Service') : L('Yeni Hizmet', 'New Service')}</h2>
      <Card className="space-y-4">
        <div>
          <label htmlFor="svc-name" className="block text-sm font-semibold text-gray-900 mb-2">{L('Hizmet adı', 'Service name')}</label>
          <input id="svc-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder={L('Örn. Saç Kesimi', 'e.g. Haircut')} />
          {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <p className="block text-sm font-semibold text-gray-900 mb-2">{L('Süre', 'Duration')}</p>
          <div className="flex flex-wrap gap-2">
            {DURATIONS.map((d) => <Chip key={d} active={d === duration} onClick={() => setDuration(d)}>{d} {L('dk', 'min')}</Chip>)}
          </div>
        </div>
        <div>
          <label htmlFor="svc-price" className="block text-sm font-semibold text-gray-900 mb-2">{L('Fiyat (₺)', 'Price (₺)')}</label>
          <input id="svc-price" inputMode="decimal" className={inputClass} value={price} onChange={(e) => setPrice(e.target.value)} placeholder="300" />
          {errors.price && <p className="text-sm text-red-600 mt-1">{errors.price}</p>}
        </div>
        <button type="submit" className={`${btnPrimary} w-full py-3`}>{service ? L('Değişiklikleri Kaydet', 'Save Changes') : L('Hizmeti Ekle', 'Add Service')}</button>
      </Card>
    </form>
  )
}

// 06:00 - 23:30 arası yarım saatlik seçenekler
const TIME_OPTIONS = Array.from({ length: 36 }, (_, i) => minutesToTime(360 + i * 30))
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]

export function BusinessHours({ business, onSaved }: { business: Business; onSaved: () => void }) {
  const { L, tr } = useL()
  const [start, setStart] = useState(business.workingHours.start)
  const [end, setEnd] = useState(business.workingHours.end)
  const [days, setDays] = useState<number[]>(business.workingHours.days)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const toggle = (d: number) => {
    setDays((list) => (list.includes(d) ? list.filter((x) => x !== d) : [...list, d].sort()))
    setMessage(null)
  }

  const save = () => {
    if (timeToMinutes(end) <= timeToMinutes(start)) {
      setMessage({ ok: false, text: L('Kapanış saati açılış saatinden sonra olmalı.', 'Closing time must be after opening time.') })
      return
    }
    if (days.length === 0) {
      setMessage({ ok: false, text: L('En az bir açık gün seçin.', 'Select at least one open day.') })
      return
    }
    updateWorkingHours(business.id, { start, end, days })
    setMessage({ ok: true, text: L('Çalışma saatleri güncellendi.', 'Working hours updated.') })
    onSaved()
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Çalışma Saatleri', 'Working Hours')}</h2>
      <Card className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="open" className="block text-sm font-semibold text-gray-900 mb-2">{L('Açılış', 'Opening')}</label>
            <select id="open" className={inputClass} value={start} onChange={(e) => { setStart(e.target.value); setMessage(null) }}>
              {TIME_OPTIONS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="close" className="block text-sm font-semibold text-gray-900 mb-2">{L('Kapanış', 'Closing')}</label>
            <select id="close" className={inputClass} value={end} onChange={(e) => { setEnd(e.target.value); setMessage(null) }}>
              {TIME_OPTIONS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-2">{L('Açık günler', 'Open days')}</p>
          <div className="divide-y divide-gray-100 border border-gray-200 rounded-lg">
            {WEEK_ORDER.map((d) => (
              <label key={d} className="flex items-center justify-between px-4 py-2.5 cursor-pointer hover:bg-gray-50">
                <span className="text-gray-900">{dayName(d, tr)}</span>
                <span className="flex items-center gap-3">
                  <span className={`text-sm font-semibold ${days.includes(d) ? 'text-akran-600' : 'text-gray-400'}`}>
                    {days.includes(d) ? L('Açık', 'Open') : L('Kapalı', 'Closed')}
                  </span>
                  <input type="checkbox" className="w-5 h-5 accent-akran-600" checked={days.includes(d)} onChange={() => toggle(d)} aria-label={dayName(d, tr)} />
                </span>
              </label>
            ))}
          </div>
        </div>
        {message && (
          <p role="status" className={`text-sm rounded-lg p-3 border ${message.ok ? 'bg-akran-50 border-akran-200 text-akran-800' : 'bg-red-50 border-red-200 text-red-700'}`}>{message.text}</p>
        )}
        <button className={`${btnPrimary} w-full py-3`} onClick={save}>{L('Kaydet', 'Save')}</button>
      </Card>
    </div>
  )
}
