'use client'

// Sistem yöneticisi ekranı: işletmeleri ve kullanıcıları listeler, pasifleştirir
import { getAllUsers, loadAllUsers, PublicUser, setUserActive } from '@/lib/auth'
import { getAppointments, getBusinesses, setBusinessActive } from '@/lib/store'
import { useEffect, useState } from 'react'
import { btnDanger, btnOutline, Card, useL } from './ui'

export function AdminPanel() {
  const { L } = useL()
  const [version, setVersion] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const businesses = getBusinesses()
  const users: PublicUser[] = getAllUsers()
  const appointmentCount = getAppointments().length
  void version

  useEffect(() => {
    loadAllUsers().then(() => setVersion((v) => v + 1))
  }, [])

  const toggleBusiness = async (id: string, active: boolean) => {
    await setBusinessActive(id, !active)
    setVersion((v) => v + 1)
  }

  const toggleUser = async (id: string, active: boolean) => {
    await setUserActive(id, !active)
    setVersion((v) => v + 1)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Sistem Yönetimi', 'System Administration')}</h2>
      <p className="text-gray-600 mb-4">
        {businesses.length} {L('işletme', 'businesses')} · {users.length} {L('kullanıcı', 'users')} · {appointmentCount} {L('randevu', 'appointments')}
      </p>

      <h3 className="text-lg font-bold text-gray-900 mb-2">{L('İşletmeler', 'Businesses')}</h3>
      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {businesses.map((b) => {
          const active = b.active !== false
          return (
            <Card key={b.id} className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-gray-900">{b.name}</p>
                <p className="text-sm text-gray-600">{b.category} · {active ? L('Aktif', 'Active') : L('Pasif', 'Disabled')}</p>
              </div>
              <button className={active ? btnDanger : btnOutline} onClick={() => toggleBusiness(b.id, active)}>
                {active ? L('Pasifleştir', 'Disable') : L('Aktifleştir', 'Enable')}
              </button>
            </Card>
          )
        })}
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2">{L('Kullanıcılar', 'Users')}</h3>
      <div className="grid md:grid-cols-2 gap-3">
        {users.map((u) => {
          const active = u.active !== false
          return (
            <Card key={u.id} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 truncate">{u.name}</p>
                <p className="text-sm text-gray-600 truncate">{u.email} · {u.role}</p>
              </div>
              {u.role !== 'admin' && (
                <button className={active ? btnDanger : btnOutline} onClick={() => toggleUser(u.id, active)}>
                  {active ? L('Pasifleştir', 'Disable') : L('Aktifleştir', 'Enable')}
                </button>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
