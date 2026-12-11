// AKILLI RANDEVU ALGORİTMASI (web)
// Mobil uygulamadaki src/utils/appointmentUtils.js ve dateUtils.js dosyalarının
// TypeScript karşılığıdır; mantık birebir aynıdır. Bu dosya sadece hesaplama yapar.

export interface WorkingHours {
  start: string // "09:00"
  end: string // "20:00"
  days: number[] // 0 = Pazar ... 6 = Cumartesi
}

// pending: onay bekliyor, approved: onaylandı, cancelled: iptal,
// completed: tamamlandı, noshow: müşteri gelmedi
export type AppointmentStatus = 'pending' | 'approved' | 'cancelled' | 'completed' | 'noshow'

export interface Appointment {
  id: string
  businessId: string
  businessName: string
  customerId: string
  customerName: string
  serviceId: string
  serviceName: string
  price: number
  employeeId: string
  employeeName: string
  date: string // "2026-12-07"
  startTime: string
  endTime: string
  status: AppointmentStatus
}

export interface TimeSlot {
  time: string
  available: boolean
  reason: '' | 'full' | 'past'
}

export const SLOT_STEP_MINUTES = 30

const DAY_NAMES_TR = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']
const DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const SHORT_DAYS_TR = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
const SHORT_DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS_TR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function twoDigits(n: number): string {
  return n < 10 ? '0' + n : String(n)
}

export function formatDateKey(date: Date): string {
  return date.getFullYear() + '-' + twoDigits(date.getMonth() + 1) + '-' + twoDigits(date.getDate())
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function getTodayKey(): string {
  return formatDateKey(new Date())
}

export function addDays(key: string, count: number): string {
  const date = parseDateKey(key)
  date.setDate(date.getDate() + count)
  return formatDateKey(date)
}

export function getNextDays(count: number): string[] {
  const today = getTodayKey()
  return Array.from({ length: count }, (_, i) => addDays(today, i))
}

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function minutesToTime(minutes: number): string {
  return twoDigits(Math.floor(minutes / 60)) + ':' + twoDigits(minutes % 60)
}

export function getWeekDay(key: string): number {
  return parseDateKey(key).getDay()
}

export function getCurrentMinutes(): number {
  const now = new Date()
  return now.getHours() * 60 + now.getMinutes()
}

export function dayName(weekDay: number, tr: boolean): string {
  return (tr ? DAY_NAMES_TR : DAY_NAMES_EN)[weekDay]
}

export function shortDayName(key: string, tr: boolean): string {
  return (tr ? SHORT_DAYS_TR : SHORT_DAYS_EN)[getWeekDay(key)]
}

// "2026-12-07" -> "7 Aralık 2026, Pazartesi"
export function formatDateLong(key: string, tr = true): string {
  const d = parseDateKey(key)
  const month = (tr ? MONTHS_TR : MONTHS_EN)[d.getMonth()]
  return `${d.getDate()} ${month} ${d.getFullYear()}, ${dayName(d.getDay(), tr)}`
}

// "2026-12-07" -> "7 Ara"
export function formatDateShort(key: string, tr = true): string {
  const d = parseDateKey(key)
  return `${d.getDate()} ${(tr ? MONTHS_TR : MONTHS_EN)[d.getMonth()].slice(0, 3)}`
}

// [aStart, aEnd) ile [bStart, bEnd) biri diğeri bitmeden başlıyorsa çakışır
export function isOverlapping(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd
}

export function getEmployeeAppointments(list: Appointment[], employeeId: string, date: string): Appointment[] {
  return list.filter((a) => a.employeeId === employeeId && a.date === date && a.status !== 'cancelled')
}

export function hasConflict(
  item: Pick<Appointment, 'id' | 'employeeId' | 'date' | 'startTime' | 'endTime'>,
  list: Appointment[]
): boolean {
  const start = timeToMinutes(item.startTime)
  const end = timeToMinutes(item.endTime)
  return getEmployeeAppointments(list, item.employeeId, item.date).some(
    (a) => a.id !== item.id && isOverlapping(start, end, timeToMinutes(a.startTime), timeToMinutes(a.endTime))
  )
}

export function isBusinessOpen(hours: WorkingHours, date: string): boolean {
  return hours.days.includes(getWeekDay(date))
}

export interface SlotOptions {
  workingHours: WorkingHours
  serviceDuration: number
  employeeId: string
  date: string
  appointments: Appointment[]
  todayKey: string
  currentMinutes: number
}

// Seçilen gün için saatleri "boş / dolu / geçmiş" olarak listeler
export function getTimeSlots(o: SlotOptions): TimeSlot[] {
  if (!isBusinessOpen(o.workingHours, o.date)) return []
  const open = timeToMinutes(o.workingHours.start)
  const close = timeToMinutes(o.workingHours.end)
  const busy = getEmployeeAppointments(o.appointments, o.employeeId, o.date)
  const slots: TimeSlot[] = []
  for (let start = open; start + o.serviceDuration <= close; start += SLOT_STEP_MINUTES) {
    const end = start + o.serviceDuration
    let reason: TimeSlot['reason'] = ''
    if (o.date < o.todayKey || (o.date === o.todayKey && start <= o.currentMinutes)) {
      reason = 'past'
    } else if (busy.some((a) => isOverlapping(start, end, timeToMinutes(a.startTime), timeToMinutes(a.endTime)))) {
      reason = 'full'
    }
    slots.push({ time: minutesToTime(start), available: reason === '', reason })
  }
  return slots
}

export function getAvailableTimes(o: SlotOptions): string[] {
  return getTimeSlots(o).filter((s) => s.available).map((s) => s.time)
}

// Dolu saate en yakın boş saatleri önerir (ör. 14:00 doluysa 13:30, 14:30)
export function suggestAlternativeTimes(available: string[], requested: string, count = 3): string[] {
  const r = timeToMinutes(requested)
  return [...available]
    .sort((a, b) => Math.abs(timeToMinutes(a) - r) - Math.abs(timeToMinutes(b) - r))
    .slice(0, count)
    .sort((a, b) => timeToMinutes(a) - timeToMinutes(b))
}

// Seçilen günde boş saat yoksa sonraki 14 gün içinde ilk uygun günü bulur
export function findNextAvailableDay(o: SlotOptions, maxDays = 14): { date: string; firstTime: string } | null {
  for (let i = 1; i <= maxDays; i++) {
    const date = addDays(o.date, i)
    const times = getAvailableTimes({ ...o, date })
    if (times.length > 0) return { date, firstTime: times[0] }
  }
  return null
}

export function calculateEndTime(start: string, duration: number): string {
  return minutesToTime(timeToMinutes(start) + duration)
}

export function sortAppointments(list: Appointment[]): Appointment[] {
  return [...list].sort((a, b) =>
    a.date !== b.date ? (a.date < b.date ? -1 : 1) : timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
  )
}
