'use client'

// Sağ alttaki WhatsApp butonu ve hazır cevaplarla çalışan basit sohbet penceresi
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useL } from '@/components/panel/ui'
import { getCurrentUser } from '@/lib/auth'
import { Business, getActiveBusinesses, initializeData } from '@/lib/store'

type Message = { from: 'bot' | 'user'; text: string }
type Step = 'menu' | 'login' | 'hours' | 'contact'

const dayNamesTr = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
const dayNamesEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// 0216 555 10 20 -> 902165551020 (wa.me bağlantısı için)
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('90')) return digits
  if (digits.startsWith('0')) return '90' + digits.slice(1)
  return '90' + digits
}

export function WhatsAppChat() {
  const { tr, L } = useL()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [step, setStep] = useState<Step>('menu')
  const [target, setTarget] = useState('') // giriş sonrası gidilecek sayfa
  const [businesses, setBusinesses] = useState<Business[]>([])

  const bottomRef = useRef<HTMLDivElement>(null)

  // Yeni mesaj veya liste gelince sohbetin en altına in
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, step])

  const options = [
    { id: 'book', text: L('Randevu almak istiyorum', 'I want to book an appointment') },
    { id: 'list', text: L('Randevularımı görüntülemek istiyorum', 'I want to see my appointments') },
    { id: 'cancel', text: L('Randevumu iptal etmek istiyorum', 'I want to cancel my appointment') },
    { id: 'hours', text: L('Çalışma saatlerini öğrenmek istiyorum', 'I want to know the working hours') },
    { id: 'contact', text: L('İşletmeyle iletişime geçmek istiyorum', 'I want to contact the business') },
  ]

  const toggle = () => {
    if (!open && messages.length === 0) {
      initializeData()
      setBusinesses(getActiveBusinesses())
      setMessages([{ from: 'bot', text: L('Merhaba! AKRAN asistanıyım. Size nasıl yardımcı olabilirim?', 'Hello! I am the AKRAN assistant. How can I help you?') }])
    }
    setOpen(!open)
  }

  const choose = (id: string, text: string) => {
    const user = getCurrentUser()
    const next: Message[] = [...messages, { from: 'user', text }]

    if (id === 'book' || id === 'list' || id === 'cancel') {
      const page = id === 'book' ? '#randevu-al' : '#randevularim'
      setTarget('/panel/' + page)
      if (!user) {
        next.push({ from: 'bot', text: L('Bu işlem için önce giriş yapmanız gerekiyor.', 'You need to sign in first.') })
        setStep('login')
      } else if (user.role !== 'customer') {
        next.push({ from: 'bot', text: L('Randevu işlemleri müşteri hesabıyla yapılır. İşletme randevularını panelden görebilirsiniz.', 'Appointment actions need a customer account. Business owners can use the panel.') })
        setStep('menu')
      } else {
        const msg =
          id === 'book'
            ? L('Randevu almak için işletme listesine gidiyoruz.', 'Opening the business list to book.')
            : id === 'list'
            ? L('Randevularınızı görmek için aşağıdaki düğmeye basın.', 'Press the button below to see your appointments.')
            : L('Randevunuzu "Randevularım" sayfasındaki "İptal Et" düğmesiyle iptal edebilirsiniz.', 'You can cancel it with the "Cancel" button on the "My Appointments" page.')
        next.push({ from: 'bot', text: msg })
        setStep('login')
      }
    } else if (id === 'hours') {
      next.push({ from: 'bot', text: L('İşletmelerin çalışma saatleri:', 'Working hours of the businesses:') })
      setStep('hours')
    } else {
      next.push({ from: 'bot', text: L('Hangi işletmeyle WhatsApp üzerinden konuşmak istersiniz?', 'Which business do you want to chat with on WhatsApp?') })
      setStep('contact')
    }
    setMessages(next)
  }

  const hoursText = (b: Business) => {
    const names = tr ? dayNamesTr : dayNamesEn
    const days = [...b.workingHours.days].sort().map((d) => names[d]).join(', ')
    return `${days} ${b.workingHours.start}–${b.workingHours.end}`
  }

  const loggedIn = (() => {
    if (!open) return false
    const u = getCurrentUser()
    return !!u && u.role === 'customer'
  })()

  const optionButton = 'w-full text-left border border-akran-500 text-akran-700 rounded-lg px-3 py-2 text-sm hover:bg-akran-50 transition'

  return (
    <>
      <button
        onClick={toggle}
        aria-label="WhatsApp"
        className="fixed bottom-4 right-4 bg-[#25D366] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:brightness-95 transition z-40"
      >
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.9 9.9 0 00-8.46 15.04L2 22l5.08-1.33A9.9 9.9 0 1012.04 2zm0 1.8a8.1 8.1 0 11-4.13 15.07l-.3-.18-3.01.79.8-2.93-.2-.31A8.1 8.1 0 0112.04 3.8zM8.6 7.5c-.2 0-.52.07-.8.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.87 1.22 3.07c.15.2 2.07 3.3 5.1 4.5 2.52 1 3.03.8 3.57.75.55-.05 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57z" />
        </svg>
      </button>

      {open && (
        <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 bg-white rounded-2xl shadow-2xl max-h-[70vh] flex flex-col border border-gray-200 z-40">
          <div className="bg-gradient-to-r from-akran-500 to-akran-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <h3 className="font-semibold">{L('AKRAN Asistan', 'AKRAN Assistant')}</h3>
            <button onClick={() => setOpen(false)} aria-label={L('Kapat', 'Close')} className="hover:opacity-80">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-lg px-3 py-2 text-sm max-w-[85%] ${m.from === 'user' ? 'bg-akran-100 text-gray-900' : 'bg-gray-100 text-gray-700'}`}>
                  {m.text}
                </div>
              </div>
            ))}

            {step === 'login' && (
              <Link href={loggedIn ? target : '/login/'} className={`${optionButton} block text-center font-semibold`}>
                {loggedIn ? L('Sayfaya git', 'Go to page') : L('Giriş yap', 'Sign in')}
              </Link>
            )}

            {step === 'hours' && (
              <div className="space-y-2 text-sm text-gray-700">
                {businesses.map((b) => (
                  <div key={b.id} className="border border-gray-200 rounded-lg px-3 py-2">
                    <p className="font-semibold">{b.name}</p>
                    <p>{hoursText(b)}</p>
                  </div>
                ))}
              </div>
            )}

            {step === 'contact' && (
              <div className="space-y-2">
                {businesses.map((b) => (
                  <a
                    key={b.id}
                    href={`https://wa.me/${whatsappNumber(b.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${optionButton} block`}
                  >
                    {b.name} · {b.phone}
                  </a>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-gray-200 p-3 space-y-2 overflow-y-auto max-h-40">
            {options.map((o) => (
              <button key={o.id} onClick={() => choose(o.id, o.text)} className={optionButton}>
                {o.text}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
