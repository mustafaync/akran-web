'use client'

// Web panelinde ortak kullanılan küçük parçalar
import { useLanguage } from '@/lib/language-context'
import { Appointment, AppointmentStatus, formatDateLong } from '@/lib/booking'
import { ReactNode } from 'react'

// Türkçe / İngilizce metin seçici: L('Kaydet', 'Save')
export function useL() {
  const { language } = useLanguage()
  const tr = language === 'tr'
  return { tr, L: (trText: string, enText: string) => (tr ? trText : enText) }
}

export const btnPrimary =
  'bg-gradient-to-r from-akran-500 to-akran-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-akran-500/40 transition disabled:opacity-50 disabled:hover:shadow-none'
export const btnOutline =
  'border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition'
export const btnDanger =
  'border border-red-300 text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-50 transition'
export const inputClass =
  'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-akran-500'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  // className kendi arka plan rengini veriyorsa beyaz arka plan eklenmez
  const bg = /(^|\s)bg-/.test(className) ? '' : 'bg-white '
  const border = /(^|\s)border-(?!gray)/.test(className) ? 'border ' : 'border border-gray-200 '
  return <div className={`${bg}rounded-xl ${border}p-5 ${className}`}>{children}</div>
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition whitespace-nowrap ${
        active ? 'bg-akran-600 border-akran-600 text-white' : 'bg-white border-gray-300 text-gray-700 hover:border-akran-500'
      }`}
    >
      {children}
    </button>
  )
}

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { L } = useL()
  const map = {
    pending: { text: L('Onay bekliyor', 'Pending'), cls: 'bg-amber-100 text-amber-800' },
    approved: { text: L('Onaylandı', 'Approved'), cls: 'bg-akran-100 text-akran-800' },
    cancelled: { text: L('İptal edildi', 'Cancelled'), cls: 'bg-red-100 text-red-700' },
    completed: { text: L('Tamamlandı', 'Completed'), cls: 'bg-blue-100 text-blue-800' },
    noshow: { text: L('Gelmedi', 'No-show'), cls: 'bg-gray-200 text-gray-700' },
  }
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${map[status].cls}`}>{map[status].text}</span>
}

// Randevu kartı: müşteri tarafında işletme adı, işletme tarafında müşteri adı gösterilir
export function AppointmentCard({
  item,
  showCustomer,
  actions,
}: {
  item: Appointment
  showCustomer?: boolean
  actions?: ReactNode
}) {
  const { tr } = useL()
  return (
    <Card className="flex flex-col gap-3" >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-bold text-gray-900 text-lg break-words">{showCustomer ? item.customerName : item.businessName}</p>
          <p className="text-akran-700 font-semibold">
            {item.serviceName} · {item.price} ₺
          </p>
        </div>
        <StatusBadge status={item.status} />
      </div>
      <div className="text-sm text-gray-600 space-y-0.5">
        <p>📅 {formatDateLong(item.date, tr)}</p>
        <p>🕒 {item.startTime} - {item.endTime}</p>
        <p>👤 {item.employeeName}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </Card>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="text-center text-gray-500 py-10 bg-white rounded-xl border border-dashed border-gray-300">{children}</p>
}
