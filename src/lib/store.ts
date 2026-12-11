// WEB PANELİ VERİ KATMANI
// Projede henüz sunucu olmadığı için veriler tarayıcının localStorage alanında tutulur.
// Mobil uygulamadaki src/services klasörünün web karşılığıdır; örnek veriler aynıdır.
// Gerçek sunucu eklendiğinde yalnızca bu dosyanın API çağrısı yapacak şekilde
// değiştirilmesi yeterlidir.

import {
  addDays,
  Appointment,
  AppointmentStatus,
  calculateEndTime,
  getCurrentMinutes,
  getTodayKey,
  hasConflict,
  isBusinessOpen,
  timeToMinutes,
  WorkingHours,
} from './booking'

export interface Employee {
  id: string
  name: string
  serviceIds?: string[] // verebildiği hizmetler (boşsa tüm hizmetleri verir)
}

export interface Business {
  id: string
  name: string
  category: string
  address: string
  phone: string
  description: string
  rating: number
  workingHours: WorkingHours
  employees: Employee[]
  active?: boolean // false ise müşterilere gösterilmez
}

export interface Service {
  id: string
  businessId: string
  name: string
  duration: number
  price: number
}

const KEYS = {
  businesses: 'akran-web-businesses',
  services: 'akran-web-services',
  appointments: 'akran-web-appointments',
  initialized: 'akran-web-initialized',
}

const WEEK = [1, 2, 3, 4, 5, 6]

const SAMPLE_BUSINESSES: Business[] = [
  {
    id: 'b1', name: 'Makas Berber', category: 'Berber', address: 'Bağdat Cad. No: 112, Kadıköy / İstanbul',
    phone: '0216 555 10 20', description: 'Klasik ve modern erkek saç kesimi, sakal tıraşı ve bakım hizmetleri.',
    rating: 4.8, workingHours: { start: '09:00', end: '20:00', days: WEEK },
    employees: [{ id: 'e1', name: 'Ahmet Usta' }, { id: 'e2', name: 'Emre Kaya' }],
  },
  {
    id: 'b2', name: 'Saç Tasarım Kuaför', category: 'Kuaför', address: 'Atatürk Bulvarı No: 45, Beylikdüzü / İstanbul',
    phone: '0212 555 30 40', description: 'Kesim, fön, boya ve saç bakımı için uzman kadromuzla hizmetinizdeyiz.',
    rating: 4.6, workingHours: { start: '10:00', end: '19:00', days: WEEK },
    employees: [{ id: 'e3', name: 'Selin Aydın' }, { id: 'e4', name: 'Zeynep Arslan' }],
  },
  {
    id: 'b3', name: 'Işıltı Güzellik Salonu', category: 'Güzellik Salonu', address: 'Cumhuriyet Mah. Gül Sok. No: 8, Esenyurt / İstanbul',
    phone: '0212 555 50 60', description: 'Cilt bakımı, kaş tasarımı, manikür ve pedikür hizmetleri.',
    rating: 4.7, workingHours: { start: '10:00', end: '18:00', days: [2, 3, 4, 5, 6] },
    employees: [{ id: 'e5', name: 'Elif Demir' }],
  },
  {
    id: 'b4', name: 'Usta Berber Salonu', category: 'Berber', address: 'İstiklal Cad. No: 210, Beyoğlu / İstanbul',
    phone: '0212 555 70 80', description: 'Çocuk tıraşı, damat tıraşı ve klasik ustura tıraşı.',
    rating: 4.5, workingHours: { start: '08:30', end: '19:30', days: WEEK },
    employees: [{ id: 'e6', name: 'Hasan Yıldız' }],
  },
]

const SAMPLE_SERVICES: Service[] = [
  { id: 's1', businessId: 'b1', name: 'Saç Kesimi', duration: 30, price: 300 },
  { id: 's2', businessId: 'b1', name: 'Sakal Tıraşı', duration: 30, price: 150 },
  { id: 's3', businessId: 'b1', name: 'Saç + Sakal', duration: 60, price: 400 },
  { id: 's4', businessId: 'b2', name: 'Kadın Saç Kesimi', duration: 60, price: 600 },
  { id: 's5', businessId: 'b2', name: 'Fön', duration: 30, price: 250 },
  { id: 's6', businessId: 'b2', name: 'Saç Boyama', duration: 120, price: 1500 },
  { id: 's7', businessId: 'b3', name: 'Cilt Bakımı', duration: 60, price: 900 },
  { id: 's8', businessId: 'b3', name: 'Manikür', duration: 30, price: 350 },
  { id: 's9', businessId: 'b3', name: 'Kaş Tasarımı', duration: 30, price: 250 },
  { id: 's10', businessId: 'b4', name: 'Saç Kesimi', duration: 30, price: 250 },
  { id: 's11', businessId: 'b4', name: 'Çocuk Tıraşı', duration: 30, price: 200 },
]

// Örnek randevular işletmenin kapalı olduğu Pazar gününe denk gelmesin
function skipSunday(date: string): string {
  return new Date(date + 'T12:00:00').getDay() === 0 ? addDays(date, 1) : date
}

function sampleAppointments(): Appointment[] {
  const today = getTodayKey()
  const tomorrow = skipSunday(addDays(today, 1))
  const base = { businessId: 'b1', businessName: 'Makas Berber' }
  return [
    { ...base, id: 'a1', customerId: 'u1', customerName: 'Ali Yılmaz', serviceId: 's1', serviceName: 'Saç Kesimi', price: 300, employeeId: 'e1', employeeName: 'Ahmet Usta', date: tomorrow, startTime: '14:00', endTime: '14:30', status: 'approved' },
    { ...base, id: 'a2', customerId: 'u3', customerName: 'Mehmet Demir', serviceId: 's3', serviceName: 'Saç + Sakal', price: 400, employeeId: 'e1', employeeName: 'Ahmet Usta', date: tomorrow, startTime: '15:00', endTime: '16:00', status: 'pending' },
    { ...base, id: 'a3', customerId: 'u4', customerName: 'Can Öztürk', serviceId: 's2', serviceName: 'Sakal Tıraşı', price: 150, employeeId: 'e2', employeeName: 'Emre Kaya', date: tomorrow, startTime: '11:00', endTime: '11:30', status: 'pending' },
    { ...base, id: 'a4', customerId: 'u5', customerName: 'Burak Şahin', serviceId: 's1', serviceName: 'Saç Kesimi', price: 300, employeeId: 'e1', employeeName: 'Ahmet Usta', date: skipSunday(addDays(today, 2)), startTime: '10:00', endTime: '10:30', status: 'approved' },
  ]
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`
}

// İlk açılışta örnek verileri yazar; sonraki açılışlarda mevcut veriler korunur
export function initializeData() {
  if (read(KEYS.initialized, false)) return
  write(KEYS.businesses, SAMPLE_BUSINESSES)
  write(KEYS.services, SAMPLE_SERVICES)
  write(KEYS.appointments, sampleAppointments())
  write(KEYS.initialized, true)
}

export function resetData() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k))
  localStorage.removeItem('akran-web-notifications')
  initializeData()
}

export const getBusinesses = (): Business[] => read(KEYS.businesses, [] as Business[])
// Müşteri ekranında yalnızca aktif işletmeler listelenir
export const getActiveBusinesses = (): Business[] => getBusinesses().filter((b) => b.active !== false)
export const getBusiness = (id: string) => getBusinesses().find((b) => b.id === id) || null
export const getServices = (businessId: string): Service[] =>
  read(KEYS.services, [] as Service[]).filter((s) => s.businessId === businessId)
export const getAppointments = (): Appointment[] => read(KEYS.appointments, [] as Appointment[])

export function saveService(service: Omit<Service, 'id'> & { id?: string }) {
  const all = read(KEYS.services, [] as Service[])
  if (service.id) {
    write(KEYS.services, all.map((s) => (s.id === service.id ? { ...s, ...service } : s)))
  } else {
    write(KEYS.services, [...all, { ...service, id: createId('s') }])
  }
}

export function deleteService(id: string) {
  write(KEYS.services, read(KEYS.services, [] as Service[]).filter((s) => s.id !== id))
}

export function updateWorkingHours(businessId: string, workingHours: WorkingHours) {
  write(KEYS.businesses, getBusinesses().map((b) => (b.id === businessId ? { ...b, workingHours } : b)))
}

// İşletme bilgilerini (ad, sektör, adres, telefon, açıklama) günceller
export function updateBusinessInfo(
  businessId: string,
  info: { name: string; category: string; address: string; phone: string; description: string }
) {
  write(KEYS.businesses, getBusinesses().map((b) => (b.id === businessId ? { ...b, ...info } : b)))
  // eski randevulardaki işletme adı da güncellensin
  write(KEYS.appointments, getAppointments().map((a) => (a.businessId === businessId ? { ...a, businessName: info.name } : a)))
}

// Sistem yöneticisi işletmeyi pasifleştirir / tekrar açar
export function setBusinessActive(businessId: string, active: boolean) {
  write(KEYS.businesses, getBusinesses().map((b) => (b.id === businessId ? { ...b, active } : b)))
}

// Çalışan ekleme / düzenleme / silme
export function saveEmployee(businessId: string, emp: { id?: string; name: string; serviceIds?: string[] }) {
  write(
    KEYS.businesses,
    getBusinesses().map((b) => {
      if (b.id !== businessId) return b
      if (emp.id) {
        return { ...b, employees: b.employees.map((e) => (e.id === emp.id ? { ...e, name: emp.name, serviceIds: emp.serviceIds } : e)) }
      }
      return { ...b, employees: [...b.employees, { id: createId('e'), name: emp.name, serviceIds: emp.serviceIds }] }
    })
  )
}

// Çalışanın bugünden sonraki aktif randevusu varsa silinmez (false döner)
export function deleteEmployee(businessId: string, employeeId: string): boolean {
  const today = getTodayKey()
  const hasFuture = getAppointments().some(
    (a) => a.employeeId === employeeId && a.date >= today && (a.status === 'pending' || a.status === 'approved')
  )
  if (hasFuture) return false
  write(
    KEYS.businesses,
    getBusinesses().map((b) => (b.id === businessId ? { ...b, employees: b.employees.filter((e) => e.id !== employeeId) } : b))
  )
  return true
}

// Müşteri hesabını silerken randevulardaki kişisel bilgiler anonimleştirilir (FOG-08)
export function anonymizeCustomer(userId: string) {
  write(
    KEYS.appointments,
    getAppointments().map((a) => (a.customerId === userId ? { ...a, customerId: 'silinmis', customerName: 'Silinmiş kullanıcı' } : a))
  )
  write(NOTIFY_KEY, read(NOTIFY_KEY, [] as AppNotification[]).filter((n) => n.targetUserId !== userId))
}

export class BookingError extends Error {
  constructor(public code: 'closed' | 'past' | 'conflict') {
    super(code)
  }
}

// Randevu oluşturur; kaydetmeden hemen önce kontroller tekrar yapılır
export function createAppointment(p: {
  customer: { id: string; name: string }
  business: Business
  service: Service
  employee: Employee
  date: string
  startTime: string
}): Appointment {
  const all = getAppointments()
  const item: Appointment = {
    id: createId('a'),
    businessId: p.business.id,
    businessName: p.business.name,
    customerId: p.customer.id,
    customerName: p.customer.name,
    serviceId: p.service.id,
    serviceName: p.service.name,
    price: p.service.price,
    employeeId: p.employee.id,
    employeeName: p.employee.name,
    date: p.date,
    startTime: p.startTime,
    endTime: calculateEndTime(p.startTime, p.service.duration),
    status: 'pending',
  }
  if (!isBusinessOpen(p.business.workingHours, p.date)) throw new BookingError('closed')
  const today = getTodayKey()
  if (p.date < today || (p.date === today && timeToMinutes(p.startTime) <= getCurrentMinutes())) {
    throw new BookingError('past')
  }
  if (hasConflict(item, all)) throw new BookingError('conflict')
  write(KEYS.appointments, [...all, item])
  notifyBooking(item)
  return item
}

export function updateAppointmentStatus(id: string, status: AppointmentStatus, by: 'customer' | 'business' = 'customer') {
  const all = getAppointments()
  const target = all.find((a) => a.id === id)
  write(KEYS.appointments, all.map((a) => (a.id === id ? { ...a, status } : a)))
  if (target) notifyStatusChange(target, status, by)
}

// ---------------- BİLDİRİMLER ----------------
// Randevu oluşturulduğunda işletmeye, işletme onaylayınca/iptal edince müşteriye,
// müşteri iptal edince işletmeye bildirim yazılır.

export interface AppNotification {
  id: string
  targetUserId?: string // müşteriye giden bildirim
  targetBusinessId?: string // işletmeye giden bildirim
  textTr: string
  textEn: string
  createdAt: string // ISO tarih
  read: boolean
}

const NOTIFY_KEY = 'akran-web-notifications'

function addNotification(n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) {
  const all = read(NOTIFY_KEY, [] as AppNotification[])
  write(NOTIFY_KEY, [{ ...n, id: createId('n'), createdAt: new Date().toISOString(), read: false }, ...all].slice(0, 200))
}

export function getNotifications(user: { id: string; businessId?: string }): AppNotification[] {
  return read(NOTIFY_KEY, [] as AppNotification[]).filter(
    (n) => n.targetUserId === user.id || (!!user.businessId && n.targetBusinessId === user.businessId)
  )
}

export function markNotificationsRead(user: { id: string; businessId?: string }) {
  const all = read(NOTIFY_KEY, [] as AppNotification[])
  write(
    NOTIFY_KEY,
    all.map((n) => (n.targetUserId === user.id || (!!user.businessId && n.targetBusinessId === user.businessId) ? { ...n, read: true } : n))
  )
}

export function notifyBooking(a: Appointment) {
  addNotification({
    targetBusinessId: a.businessId,
    textTr: `Yeni randevu talebi: ${a.customerName}, ${a.serviceName} (${a.date} ${a.startTime}, ${a.employeeName})`,
    textEn: `New booking request: ${a.customerName}, ${a.serviceName} (${a.date} ${a.startTime}, ${a.employeeName})`,
  })
}

// by: işlemi kim yaptı
export function notifyStatusChange(a: Appointment, status: AppointmentStatus, by: 'customer' | 'business') {
  // tamamlandı / gelmedi durumlarında bildirim gönderilmez
  if (status !== 'approved' && status !== 'cancelled') return
  if (by === 'business') {
    addNotification({
      targetUserId: a.customerId,
      textTr: status === 'approved'
        ? `${a.businessName} randevunuzu onayladı: ${a.serviceName}, ${a.date} ${a.startTime}`
        : `${a.businessName} randevunuzu iptal etti: ${a.serviceName}, ${a.date} ${a.startTime}`,
      textEn: status === 'approved'
        ? `${a.businessName} approved your booking: ${a.serviceName}, ${a.date} ${a.startTime}`
        : `${a.businessName} cancelled your booking: ${a.serviceName}, ${a.date} ${a.startTime}`,
    })
  } else if (status === 'cancelled') {
    addNotification({
      targetBusinessId: a.businessId,
      textTr: `${a.customerName} randevusunu iptal etti: ${a.serviceName}, ${a.date} ${a.startTime}`,
      textEn: `${a.customerName} cancelled the booking: ${a.serviceName}, ${a.date} ${a.startTime}`,
    })
  }
}
