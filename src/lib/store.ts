// WEB PANELİ VERİ KATMANI
// Veriler ortak Supabase veritabanında tutulur (mobil uygulama da aynı veritabanını kullanır).
// Okuma işlemleri hızlı olsun diye veriler bir kez çekilip bellekte tutulur (loadData),
// yazma işlemleri ise doğrudan veritabanına yapılır ve sonrasında veriler yenilenir.

import { supabase } from './supabase'
import {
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

export interface AppNotification {
  id: string
  targetUserId?: string // müşteriye giden bildirim
  targetBusinessId?: string // işletmeye giden bildirim
  textTr: string
  textEn: string
  createdAt: string // ISO tarih
  read: boolean
}

let businesses: Business[] = []
let services: Service[] = []
let appointments: Appointment[] = []
let notifications: AppNotification[] = []

const hhmm = (t: string) => t.slice(0, 5)

function toAppointment(r: any): Appointment {
  return {
    id: r.id,
    businessId: r.business_id,
    businessName: r.business_name || '',
    customerId: r.customer_id || '',
    customerName: r.customer_name || '',
    serviceId: r.service_id || '',
    serviceName: r.service_name || '',
    price: Number(r.price || 0),
    employeeId: r.employee_id,
    employeeName: r.employee_name || '',
    date: r.date,
    startTime: hhmm(r.start_time),
    endTime: hhmm(r.end_time),
    status: r.status,
  }
}

// Tüm verileri veritabanından yeniler. Giriş yapılmamışsa yalnızca herkese açık veriler gelir.
// Veriler çekilirse true, veritabanına ulaşılamazsa false döner (ekranlar bu durumda hata gösterir)
export async function loadData(): Promise<boolean> {
  let b, e, s
  try {
    ;[b, e, s] = await Promise.all([
      supabase.from('businesses').select('*').order('id'),
      supabase.from('employees').select('*').order('id'),
      supabase.from('services').select('*').order('id'),
    ])
  } catch {
    return false
  }
  if (b.error || e.error || s.error) return false
  businesses = (b.data || []).map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    address: r.address,
    phone: r.phone,
    description: r.description,
    rating: Number(r.rating),
    workingHours: { start: r.work_start, end: r.work_end, days: r.work_days },
    employees: (e.data || [])
      .filter((x) => x.business_id === r.id)
      .map((x) => ({ id: x.id, name: x.name, serviceIds: x.service_ids || undefined })),
    active: r.active,
  }))
  services = (s.data || []).map((r) => ({ id: r.id, businessId: r.business_id, name: r.name, duration: r.duration, price: Number(r.price) }))

  const { data: session } = await supabase.auth.getSession()
  if (!session.session) {
    appointments = []
    notifications = []
    return true
  }
  const own = await supabase.from('appointments').select('*')
  const list = (own.data || []).map(toAppointment)
  // Başkalarının randevularının içeriği görünmez; yalnızca dolu saatler alınır
  const busy = await Promise.all(businesses.map((x) => supabase.rpc('dolu_saatler', { p_business: x.id })))
  const ids = new Set(list.map((a) => a.id))
  for (const res of busy) {
    for (const r of res.data || []) {
      if (!ids.has(r.id)) {
        list.push({ ...toAppointment({ ...r, business_name: '', customer_id: null, customer_name: '', service_id: '', service_name: '', price: 0, employee_name: '' }) })
      }
    }
  }
  appointments = list

  const n = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(200)
  notifications = (n.data || []).map((r) => ({
    id: r.id,
    targetUserId: r.target_user_id || undefined,
    targetBusinessId: r.target_business_id || undefined,
    textTr: r.text_tr,
    textEn: r.text_en,
    createdAt: r.created_at,
    read: r.read,
  }))
  return true
}

// Eski adıyla da çağrılabilsin diye
export const initializeData = loadData

export const getBusinesses = (): Business[] => businesses
// Müşteri ekranında yalnızca aktif işletmeler listelenir
export const getActiveBusinesses = (): Business[] => businesses.filter((b) => b.active !== false)
export const getBusiness = (id: string) => businesses.find((b) => b.id === id) || null
export const getServices = (businessId: string): Service[] => services.filter((s) => s.businessId === businessId)
export const getAppointments = (): Appointment[] => appointments

export async function saveService(service: Omit<Service, 'id'> & { id?: string }) {
  const row = { business_id: service.businessId, name: service.name, duration: service.duration, price: service.price }
  if (service.id) await supabase.from('services').update(row).eq('id', service.id)
  else await supabase.from('services').insert(row)
  await loadData()
}

export async function deleteService(id: string) {
  await supabase.from('services').delete().eq('id', id)
  await loadData()
}

export async function updateWorkingHours(businessId: string, workingHours: WorkingHours) {
  await supabase
    .from('businesses')
    .update({ work_start: workingHours.start, work_end: workingHours.end, work_days: workingHours.days })
    .eq('id', businessId)
  await loadData()
}

// İşletme bilgilerini (ad, sektör, adres, telefon, açıklama) günceller
export async function updateBusinessInfo(
  businessId: string,
  info: { name: string; category: string; address: string; phone: string; description: string }
) {
  await supabase.from('businesses').update(info).eq('id', businessId)
  // eski randevulardaki işletme adı da güncellensin
  await supabase.from('appointments').update({ business_name: info.name }).eq('business_id', businessId)
  await loadData()
}

// Sistem yöneticisi işletmeyi pasifleştirir / tekrar açar
export async function setBusinessActive(businessId: string, active: boolean) {
  await supabase.from('businesses').update({ active }).eq('id', businessId)
  await loadData()
}

// Çalışan ekleme / düzenleme
export async function saveEmployee(businessId: string, emp: { id?: string; name: string; serviceIds?: string[] }) {
  const row = { business_id: businessId, name: emp.name, service_ids: emp.serviceIds || null }
  if (emp.id) await supabase.from('employees').update(row).eq('id', emp.id)
  else await supabase.from('employees').insert(row)
  await loadData()
}

// Çalışanın bugünden sonraki aktif randevusu varsa silinmez (false döner)
export async function deleteEmployee(businessId: string, employeeId: string): Promise<boolean> {
  const today = getTodayKey()
  const hasFuture = appointments.some(
    (a) => a.employeeId === employeeId && a.date >= today && (a.status === 'pending' || a.status === 'approved')
  )
  if (hasFuture) return false
  await supabase.from('employees').delete().eq('id', employeeId).eq('business_id', businessId)
  await loadData()
  return true
}

export class BookingError extends Error {
  constructor(public code: 'closed' | 'past' | 'conflict') {
    super(code)
  }
}

// Randevu oluşturur. Çakışma kontrolü veritabanında da yapılır; aynı anda iki kişi aynı saati alamaz.
export async function createAppointment(p: {
  customer: { id: string; name: string }
  business: Business
  service: Service
  employee: Employee
  date: string
  startTime: string
}): Promise<void> {
  if (!isBusinessOpen(p.business.workingHours, p.date)) throw new BookingError('closed')
  const today = getTodayKey()
  if (p.date < today || (p.date === today && timeToMinutes(p.startTime) <= getCurrentMinutes())) {
    throw new BookingError('past')
  }
  const endTime = calculateEndTime(p.startTime, p.service.duration)
  const check = { id: '', employeeId: p.employee.id, date: p.date, startTime: p.startTime, endTime }
  if (hasConflict(check, appointments)) throw new BookingError('conflict')

  const { error } = await supabase.from('appointments').insert({
    business_id: p.business.id,
    business_name: p.business.name,
    customer_id: p.customer.id,
    customer_name: p.customer.name,
    service_id: p.service.id,
    service_name: p.service.name,
    price: p.service.price,
    employee_id: p.employee.id,
    employee_name: p.employee.name,
    date: p.date,
    start_time: p.startTime,
    end_time: endTime,
  })
  if (error) {
    await loadData()
    if (error.message.includes('isletme_kapali')) throw new BookingError('closed')
    if (error.message.includes('gecmis_tarih')) throw new BookingError('past')
    throw new BookingError('conflict')
  }
  await loadData()
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus) {
  await supabase.from('appointments').update({ status }).eq('id', id)
  await loadData()
}

// ---------------- BİLDİRİMLER ----------------
// Bildirimleri veritabanı oluşturur (randevu alınınca işletmeye, onay/iptalde müşteriye).

export function getNotifications(user: { id: string; businessId?: string }): AppNotification[] {
  return notifications.filter((n) => n.targetUserId === user.id || (!!user.businessId && n.targetBusinessId === user.businessId))
}

export async function markNotificationsRead() {
  await supabase.from('notifications').update({ read: true }).eq('read', false)
  await loadData()
}
