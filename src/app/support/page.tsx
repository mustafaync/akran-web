'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useLanguage } from '@/lib/language-context'
import { useState } from 'react'

export default function Support() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState('faq')

  const faqItems = [
    {
      questionEn: 'How do I get started?',
      questionTr: 'Nasıl başlayabilirim?',
      answerEn: 'Simply sign up for an account, configure your business settings, and you\'re ready to start accepting appointments.',
      answerTr: 'Bir hesap oluşturup işletme ayarlarınızı yaptıktan sonra randevu almaya başlayabilirsiniz.',
    },
    {
      questionEn: 'What payment methods do you accept?',
      questionTr: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
      answerEn: 'Online payment is a planned feature and is not available yet.',
      answerTr: 'Çevrimiçi ödeme planlanan bir özelliktir ve henüz kullanılamamaktadır.',
    },
    {
      questionEn: 'Can I integrate with other tools?',
      questionTr: 'Diğer araçlarla entegre edebilir miyim?',
      answerEn: 'Integrations with calendar and communication tools are planned for later versions.',
      answerTr: 'Takvim ve iletişim araçlarıyla entegrasyonlar sonraki sürümler için planlanmaktadır.',
    },
    {
      questionEn: 'Is my data secure?',
      questionTr: 'Verilerim güvenli mi?',
      answerEn: 'Data security is a priority in the design. Encrypted connections and KVKK-compliant data handling are planned for the live system.',
      answerTr: 'Veri güvenliği tasarımın önceliklerindendir. Canlı sistemde şifreli bağlantı ve KVKK\'ya uygun veri işleme planlanmaktadır.',
    },
  ]

  const [isSent, setIsSent] = useState(false)

  // Proje henüz yayında olmadığı için iletişim bilgisi olarak proje bilgileri gösterilir
  const contactInfo = [
    {
      titleEn: 'Project Team',
      titleTr: 'Proje Ekibi',
      valueEn: 'Mustafa Yancı, Mustafa Ata',
      valueTr: 'Mustafa Yancı, Mustafa Ata',
    },
    {
      titleEn: 'Advisor',
      titleTr: 'Danışman',
      valueEn: 'Fuat Candan',
      valueTr: 'Fuat Candan',
    },
    {
      titleEn: 'University',
      titleTr: 'Üniversite',
      valueEn: 'İstanbul Beykent University, Computer Engineering',
      valueTr: 'İstanbul Beykent Üniversitesi, Bilgisayar Mühendisliği',
    },
  ]

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Help & Support' : 'Yardım ve Destek'}
          </h1>
          <p className="text-xl text-gray-600">
            {language === 'en'
              ? 'Frequently asked questions and project information'
              : 'Sık sorulan sorular ve proje bilgileri'}
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Tab Buttons */}
          <div className="flex gap-4 mb-12 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-6 py-3 font-semibold border-b-2 transition ${
                activeTab === 'faq'
                  ? 'border-akran-600 text-akran-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {language === 'en' ? 'FAQ' : 'SSS'}
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-6 py-3 font-semibold border-b-2 transition ${
                activeTab === 'contact'
                  ? 'border-akran-600 text-akran-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {language === 'en' ? 'Contact' : 'İletişim'}
            </button>
          </div>

          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div className="space-y-6">
              {faqItems.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {language === 'en' ? item.questionEn : item.questionTr}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'en' ? item.answerEn : item.answerTr}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {language === 'en' ? info.titleEn : info.titleTr}
                    </h4>
                    <p className="text-akran-600 font-semibold">
                      {language === 'en' ? info.valueEn : info.valueTr}
                    </p>
                  </div>
                ))}
              </div>

              {/* Contact Form */}
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  // Demo form: mesaj bir sunucuya gönderilmez
                  e.preventDefault()
                  setIsSent(true)
                }}
              >
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    {language === 'en' ? 'Name' : 'Ad'}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-akran-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    {language === 'en' ? 'Email' : 'E-posta'}
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-akran-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    {language === 'en' ? 'Message' : 'Mesaj'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-akran-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-akran-500 to-akran-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-akran-500/50 transition"
                >
                  {language === 'en' ? 'Send Message' : 'Mesaj Gönder'}
                </button>
                {isSent && (
                  <p className="text-sm text-akran-700">
                    {language === 'en'
                      ? 'Thank you! This is a demo form, so the message was not sent.'
                      : 'Teşekkürler! Bu bir demo formdur, mesaj gönderilmedi.'}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
