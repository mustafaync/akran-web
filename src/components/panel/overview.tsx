'use client'

// Kontrol paneli (genel bakış) ve bildirimler ekranları
import { PublicUser } from '@/lib/auth'
import { addDays, formatDateLong, getTodayKey, sortAppointments } from '@/lib/booking'
import { AppNotification, Business, getAppointments, getNotifications, getServices, markNotificationsRead } from '@/lib/store'
import { useEffect, useState } from 'react'
import { QrBox } from '@/components/qr-box'
import { SITE_URL, slugify } from '@/lib/site'
import { AppointmentCard, btnOutline, btnPrimary, Card, Empty, useL } from './ui'

function Stat({ label, value, accent }: { label: string; value: number | string; accent?: boolean }) {
  return (
    <Card className={accent ? 'bg-black border-black' : ''}>
      <p className={`text-sm ${accent ? 'text-lime-300' : 'text-gray-500'}`}>{label}</p>
      <p className={`text-3xl font-black mt-1 ${accent ? 'text-lime-400' : 'text-gray-900'}`}>{value}</p>
    </Card>
  )
}

export function CustomerOverview({ user, go }: { user: PublicUser; go: (tab: 'browse' | 'mine' | 'notifications') => void }) {
  const { L } = useL()
  const today = getTodayKey()
  const mine = sortAppointments(getAppointments().filter((a) => a.customerId === user.id))
  const upcoming = mine.filter((a) => (a.status === 'pending' || a.status === 'approved') && a.date >= today)
  const unread = getNotifications(user).filter((n) => !n.read).length
  const next = upcoming[0]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">{L(`Hoş geldiniz, ${user.name.split(' ')[0]}`, `Welcome, ${user.name.split(' ')[0]}`)}</h2>
      <p className="text-gray-600 mb-6">{L('Randevularınızın özeti', 'Summary of your appointments')}</p>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <Stat label={L('Yaklaşan randevu', 'Upcoming')} value={upcoming.length} accent />
        <Stat label={L('Onay bekleyen', 'Pending')} value={upcoming.filter((a) => a.status === 'pending').length} />
        <Stat label={L('Toplam randevu', 'Total bookings')} value={mine.length} />
        <Stat label={L('Okunmamış bildirim', 'Unread notifications')} value={unread} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold text-gray-900 mb-3">{L('Sıradaki randevunuz', 'Your next appointment')}</h3>
          {next ? <AppointmentCard item={next} /> : <Empty>{L('Yaklaşan randevunuz yok.', 'You have no upcoming appointments.')}</Empty>}
        </div>
        <Card className="h-fit">
          <h3 className="font-bold text-gray-900 mb-3">{L('Hızlı işlemler', 'Quick actions')}</h3>
          <div className="flex flex-col gap-3">
            <button className={btnPrimary} onClick={() => go('browse')}>{L('Yeni Randevu Al', 'Book an Appointment')}</button>
            <button className={btnOutline} onClick={() => go('mine')}>{L('Randevularımı Gör', 'See My Appointments')}</button>
            <button className={btnOutline} onClick={() => go('notifications')}>{L('Bildirimler', 'Notifications')}{unread ? ` (${unread})` : ''}</button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export function BusinessOverview({ user, business, go }: { user: PublicUser; business: Business; go: (tab: 'incoming' | 'calendar' | 'services' | 'notifications') => void }) {
  const { L, tr } = useL()
  const today = getTodayKey()
  const weekEnd = addDays(today, 6)
  const all = sortAppointments(getAppointments().filter((a) => a.businessId === business.id))
  const active = all.filter((a) => a.status !== 'cancelled')
  const todayList = active.filter((a) => a.date === today)
  const pending = active.filter((a) => a.status === 'pending' && a.date >= today)
  const week = active.filter((a) => a.date >= today && a.date <= weekEnd)
  const weekIncome = week.filter((a) => a.status === 'approved' || a.status === 'completed').reduce((sum, a) => sum + a.price, 0)
  const unread = getNotifications(user).filter((n) => !n.read).length

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">{business.name}</h2>
      <p className="text-gray-600 mb-6">{formatDateLong(today, tr)}</p>
      <Card className="mb-6">
        <p className="font-bold text-gray-900">{L('İşletme sayfanız ve QR kodunuz', 'Your business page and QR code')}</p>
        <p className="text-sm text-gray-600 mt-1 break-all">{`${SITE_URL}/isletme/${slugify(business.name)}/`}</p>
        <p className="text-xs text-gray-500 mt-1">{getServices(business.id).length === 0 ? L('Müşterilerin sizi görmesi için en az bir hizmet ekleyin.', 'Add at least one service so customers can find you.') : L('Müşterilerle paylaşabilirsiniz.', 'Share it with your customers.')}</p>
        <div className="mt-3"><QrBox url={`${SITE_URL}/isletme/${slugify(business.name)}/`} name={slugify(business.name)} /></div>
      </Card>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <Stat label={L('Bugünkü randevu', "Today's appointments")} value={todayList.length} accent />
        <Stat label={L('Onay bekleyen', 'Pending')} value={pending.length} />
        <Stat label={L('Önümüzdeki 7 gün', 'Next 7 days')} value={week.length} />
        <Stat label={L('7 günlük onaylı tutar', 'Approved (7 days)')} value={`${weekIncome} ₺`} />
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="font-bold text-gray-900 mb-3">{L('Onay bekleyen randevular', 'Pending appointments')}</h3>
          {pending.length === 0 ? (
            <Empty>{L('Onay bekleyen randevu yok.', 'No pending appointments.')}</Empty>
          ) : (
            <Card className="p-0 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-left">
                  <tr>
                    <th className="px-4 py-3">{L('Müşteri', 'Customer')}</th>
                    <th className="px-4 py-3">{L('Hizmet', 'Service')}</th>
                    <th className="px-4 py-3">{L('Tarih / Saat', 'Date / Time')}</th>
                    <th className="px-4 py-3">{L('Çalışan', 'Staff')}</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.slice(0, 6).map((a) => (
                    <tr key={a.id} className="border-t border-gray-100">
                      <td className="px-4 py-3 font-semibold text-gray-900">{a.customerName}</td>
                      <td className="px-4 py-3">{a.serviceName}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{a.date} · {a.startTime}</td>
                      <td className="px-4 py-3">{a.employeeName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </div>
        <Card className="h-fit">
          <h3 className="font-bold text-gray-900 mb-3">{L('Hızlı işlemler', 'Quick actions')}</h3>
          <div className="flex flex-col gap-3">
            <button className={btnPrimary} onClick={() => go('incoming')}>{L('Randevuları Yönet', 'Manage Appointments')}</button>
            <button className={btnOutline} onClick={() => go('calendar')}>{L('Takvimi Aç', 'Open Calendar')}</button>
            <button className={btnOutline} onClick={() => go('services')}>{L('Hizmetler', 'Services')} ({getServices(business.id).length})</button>
            <button className={btnOutline} onClick={() => go('notifications')}>{L('Bildirimler', 'Notifications')}{unread ? ` (${unread})` : ''}</button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export function NotificationsView({ user, onRead }: { user: PublicUser; onRead: () => void }) {
  const { L, tr } = useL()
  const [list] = useState<AppNotification[]>(() => getNotifications(user))

  // Sayfa açılınca bildirimler okundu sayılır (liste ilk hâliyle gösterilir)
  useEffect(() => {
    markNotificationsRead()
    onRead()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{L('Bildirimler', 'Notifications')}</h2>
      {list.length === 0 ? (
        <Empty>{L('Henüz bildiriminiz yok. Randevu alındığında, onaylandığında veya iptal edildiğinde burada görünür.', 'No notifications yet. They appear here when a booking is made, approved or cancelled.')}</Empty>
      ) : (
        <div className="space-y-3">
          {list.map((n) => (
            <Card key={n.id} className={`flex gap-3 items-start ${n.read ? '' : 'border-akran-500 bg-akran-50'}`}>
              <span aria-hidden className="text-xl">🔔</span>
              <div className="min-w-0">
                <p className="text-gray-900">{tr ? n.textTr : n.textEn}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(n.createdAt).toLocaleString(tr ? 'tr-TR' : 'en-GB')}
                  {!n.read && <b className="text-akran-700 ml-2">{L('Yeni', 'New')}</b>}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
