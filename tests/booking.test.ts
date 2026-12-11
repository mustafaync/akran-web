// Randevu mantığı için basit testler (npm test ile çalışır)
import { describe, expect, it } from 'vitest'
import {
  Appointment,
  calculateEndTime,
  getAvailableTimes,
  hasConflict,
  isBusinessOpen,
  isOverlapping,
  SlotOptions,
  suggestAlternativeTimes,
} from '../src/lib/booking'

// Testlerde kullanılan örnek randevu
function ornekRandevu(start: string, end: string, status: Appointment['status'] = 'approved'): Appointment {
  return {
    id: 'a1',
    businessId: 'b1',
    businessName: 'Test Berber',
    customerId: 'u1',
    customerName: 'Ali',
    serviceId: 's1',
    serviceName: 'Saç Kesimi',
    price: 300,
    employeeId: 'e1',
    employeeName: 'Ahmet',
    date: '2030-01-07', // Pazartesi
    startTime: start,
    endTime: end,
    status,
  }
}

const calismaSaatleri = { start: '09:00', end: '12:00', days: [1, 2, 3, 4, 5] }

function secenekler(appointments: Appointment[]): SlotOptions {
  return {
    workingHours: calismaSaatleri,
    serviceDuration: 30,
    employeeId: 'e1',
    date: '2030-01-07',
    appointments,
    todayKey: '2029-12-31',
    currentMinutes: 0,
  }
}

describe('randevu çakışması', () => {
  it('çakışan saatleri bulur', () => {
    expect(isOverlapping(540, 570, 560, 600)).toBe(true)
  })

  it('arka arkaya randevular çakışmaz', () => {
    expect(isOverlapping(540, 570, 570, 600)).toBe(false)
  })

  it('aynı çalışana aynı saat ikinci kez verilmez', () => {
    const var1 = [ornekRandevu('10:00', '10:30')]
    const yeni = { id: 'yeni', employeeId: 'e1', date: '2030-01-07', startTime: '10:00', endTime: '10:30' }
    expect(hasConflict(yeni, var1)).toBe(true)
  })

  it('farklı çalışanın aynı saati çakışma sayılmaz', () => {
    const var1 = [ornekRandevu('10:00', '10:30')]
    const yeni = { id: 'yeni', employeeId: 'e2', date: '2030-01-07', startTime: '10:00', endTime: '10:30' }
    expect(hasConflict(yeni, var1)).toBe(false)
  })

  it('iptal edilen randevunun saati tekrar alınabilir', () => {
    const var1 = [ornekRandevu('10:00', '10:30', 'cancelled')]
    const yeni = { id: 'yeni', employeeId: 'e1', date: '2030-01-07', startTime: '10:00', endTime: '10:30' }
    expect(hasConflict(yeni, var1)).toBe(false)
  })
})

describe('saatler ve günler', () => {
  it('bitiş saatini hesaplar', () => {
    expect(calculateEndTime('09:30', 45)).toBe('10:15')
  })

  it('hafta sonu kapalıdır', () => {
    expect(isBusinessOpen(calismaSaatleri, '2030-01-07')).toBe(true) // Pazartesi
    expect(isBusinessOpen(calismaSaatleri, '2030-01-06')).toBe(false) // Pazar
  })

  it('dolu saat boş saatler listesinde çıkmaz', () => {
    const saatler = getAvailableTimes(secenekler([ornekRandevu('10:00', '10:30')]))
    expect(saatler).not.toContain('10:00')
    expect(saatler).toContain('09:30')
  })

  it('dolu saat için en yakın boş saatleri önerir', () => {
    const oneri = suggestAlternativeTimes(['09:00', '09:30', '10:30', '11:00', '11:30'], '10:00')
    expect(oneri).toEqual(['09:00', '09:30', '10:30'])
  })
})
