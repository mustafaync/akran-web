'use client'

import { ReactNode, createContext, useContext, useEffect, useState } from 'react'

type Language = 'en' | 'tr'

// Sitedeki bütün metinler burada iki dilde tutulur.
// Bileşenler metinleri t('bolum.anahtar') fonksiyonuyla okur.
const translations = {
  en: {
    nav: {
      solutions: 'Solutions',
      security: 'Security',
      pricing: 'Pricing',
      faq: 'FAQ',
      login: 'Sign In',
      register: 'Sign Up',
      account: 'My Account',
      blog: 'Blog',
      contact: 'Contact',
    },
    hero: {
      title: 'Smart. Easy. Appointment. Now. In Your Network.',
      subtitle: 'Your business\'s digital heart beats with AKRAN. End conflicts, take efficiency to the cloud.',
    },
    features: {
      title: 'Powerful Features',
      subtitle: 'The features AKRAN aims to offer. Some of them are still under development.',
      items: {
        booking: {
          title: 'Online Appointment Booking',
          description: 'Allow clients to book appointments anytime, anywhere',
        },
        calendar: {
          title: 'Smart Calendar',
          description: 'Intelligent scheduling that optimizes your time',
        },
        conflict: {
          title: 'Conflict Prevention',
          description: 'Automatic detection and prevention of double bookings',
        },
        reminders: {
          title: 'SMS & Email Reminders',
          description: 'Automated notifications to reduce no-shows',
        },
        payments: {
          title: 'Online Payments',
          description: 'Secure payment processing built-in',
        },
        staff: {
          title: 'Multi-Staff Support',
          description: 'Manage multiple employees and their schedules',
        },
        branches: {
          title: 'Multi-Branch Support',
          description: 'Control multiple locations from one dashboard',
        },
        mobile: {
          title: 'Mobile Responsive',
          description: 'Fully optimized for all devices',
        },
        admin: {
          title: 'Admin Panel',
          description: 'Complete control over your business settings',
        },
        reporting: {
          title: 'Reporting & Analytics',
          description: 'Detailed insights into your business metrics',
        },
        api: {
          title: 'API & Integrations',
          description: 'Connect with your favorite tools and platforms',
        },
      },
    },
    howitworks: {
      title: 'How It Works',
      subtitle: 'Get started in 3 simple steps',
      steps: [
        {
          title: 'Sign Up',
          description: 'Create your account and set up your business profile in minutes',
        },
        {
          title: 'Customize Settings',
          description: 'Configure your services, staff, and availability',
        },
        {
          title: 'Start Booking',
          description: 'Begin accepting appointments from your customers',
        },
      ],
    },
    pricing: {
      title: 'Simple, Transparent Pricing',
      subtitle: 'Choose the plan that works best for you',
      monthly: 'Monthly',
      toggle: 'Yearly',
      popular: 'Popular',
      button: 'Coming Soon',
      description: 'Our pricing is currently being updated. Coming soon.',
      plans: [
        {
          name: 'Starter',
          features: [
            'Up to 1 staff member',
            'Basic appointment management',
            'Email reminders',
            'Mobile app access',
          ],
        },
        {
          name: 'Professional',
          features: [
            'Up to 5 staff members',
            'Advanced scheduling',
            'SMS & Email reminders',
            'Online payments',
            'Analytics dashboard',
          ],
        },
        {
          name: 'Enterprise',
          features: [
            'Unlimited staff members',
            'Multi-branch management',
            'Custom integrations',
            'Priority support',
            'Advanced reporting',
          ],
        },
      ],
    },
    trust: {
      title: 'Security and Privacy First',
      subtitle: 'AKRAN is being designed with data security in mind',
      compliance: 'Designed for KVKK & GDPR',
      complianceText: 'Only the personal data needed for appointments is planned to be collected, in line with KVKK and GDPR principles.',
      security: 'SSL & Secure Infrastructure',
      securityText: 'Encrypted connections (HTTPS) and role-based access are planned for the live system.',
      audienceTitle: 'Who Is AKRAN For?',
      audiences: [
        {
          title: 'Barbers',
          text: 'Customers see free times and book in seconds instead of calling.',
        },
        {
          title: 'Hair & Beauty Salons',
          text: 'Several employees and services with different durations are managed in one calendar.',
        },
        {
          title: 'Clinics & Consultants',
          text: 'Overlapping appointments for the same staff member are prevented automatically.',
        },
      ],
    },
    cta: {
      primary: 'Explore the AKRAN Prototype',
      description: 'AKRAN is a graduation project. You can try the app in your browser with the demo accounts, or review its source code on GitHub.',
      button: 'Open the App in Browser',
      code: 'Source Code',
    },
    newsletter: {
      title: 'Stay Updated',
      subtitle: 'Get the latest news and updates delivered to your inbox',
      placeholder: 'Enter your email',
      button: 'Subscribe',
      success: 'Thank you! (Demo form: no email is sent or stored.)',
    },
    footer: {
      tagline: 'Smart appointment management for modern businesses.',
      company: 'Company',
      legal: 'Legal',
      follow: 'Follow Us',
      about: 'About Us',
      contact: 'Contact',
      kvkk: 'KVKK / Privacy',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      project: 'Graduation project – İstanbul Beykent University, Computer Engineering',
      team: 'Prepared by: Mustafa Yancı, Mustafa Ata · Advisor: Fuat Candan',
      rights: 'All rights reserved',
    },
    cookie: {
      text: 'This site only stores your cookie choice in your browser.',
      accept: 'Accept',
      decline: 'Decline',
    },
    chat: {
      title: 'Support',
      welcome: 'Hi! How can we help you today?',
      reply: 'Thanks for your message. This is a demo chat, so messages are not sent to anyone.',
      placeholder: 'Type a message...',
      send: 'Send',
    },
  },
  tr: {
    nav: {
      solutions: 'Çözümler',
      security: 'Güvenlik',
      pricing: 'Fiyat',
      faq: 'SSS',
      login: 'Giriş Yap',
      register: 'Kayıt Ol',
      account: 'Hesabım',
      blog: 'Blog',
      contact: 'İletişim',
    },
    hero: {
      title: 'Akıllı. Kolay. Randevu. Artık. Network\'ünüzde.',
      subtitle: 'İşletmenizin dijital kalbi AKRAN ile atar. Çakışmaları bitirin, verimliliği bulutların üzerine taşıyın.',
    },
    features: {
      title: 'Güçlü Özellikler',
      subtitle: 'AKRAN ile sunulması hedeflenen özellikler. Bir kısmı hâlâ geliştirme aşamasındadır.',
      items: {
        booking: {
          title: 'Çevrimiçi Randevu',
          description: 'Müşterilerin her zaman ve her yerden randevu almasını sağlayın',
        },
        calendar: {
          title: 'Akıllı Takvim',
          description: 'Zamanınızı en verimli şekilde kullanan planlama',
        },
        conflict: {
          title: 'Çakışma Önleme',
          description: 'Aynı saate iki randevu verilmesinin otomatik olarak engellenmesi',
        },
        reminders: {
          title: 'SMS ve E-posta Hatırlatmaları',
          description: 'Otomatik bildirimlerle gelmeyen müşteri sayısını azaltın',
        },
        payments: {
          title: 'Çevrimiçi Ödemeler',
          description: 'Güvenli, yerleşik ödeme altyapısı',
        },
        staff: {
          title: 'Çok Personelli Destek',
          description: 'Birden fazla çalışanı ve takvimlerini yönetin',
        },
        branches: {
          title: 'Çok Şubeli Destek',
          description: 'Tek panelden birden fazla şubeyi yönetin',
        },
        mobile: {
          title: 'Mobil Uyumlu',
          description: 'Tüm cihazlarda düzgün çalışan arayüz',
        },
        admin: {
          title: 'Yönetici Paneli',
          description: 'İşletme ayarlarınız üzerinde tam kontrol',
        },
        reporting: {
          title: 'Raporlama ve Analiz',
          description: 'İşletmenizle ilgili ayrıntılı istatistikler',
        },
        api: {
          title: 'API ve Entegrasyonlar',
          description: 'Kullandığınız araç ve platformlarla bağlantı',
        },
      },
    },
    howitworks: {
      title: 'Nasıl Çalışır?',
      subtitle: '3 basit adımda başlayın',
      steps: [
        {
          title: 'Kaydolun',
          description: 'Hesabınızı oluşturun ve işletme profilinizi dakikalar içinde hazırlayın',
        },
        {
          title: 'Ayarları Yapın',
          description: 'Hizmetlerinizi, personelinizi ve çalışma saatlerinizi belirleyin',
        },
        {
          title: 'Randevu Almaya Başlayın',
          description: 'Müşterilerinizden çevrimiçi randevu almaya başlayın',
        },
      ],
    },
    pricing: {
      title: 'Basit ve Şeffaf Fiyatlandırma',
      subtitle: 'Size en uygun planı seçin',
      monthly: 'Aylık',
      toggle: 'Yıllık',
      popular: 'Popüler',
      button: 'Yakında',
      description: 'Fiyatlandırmamız şu anda güncellenmektedir. Yakında.',
      plans: [
        {
          name: 'Başlangıç',
          features: [
            '1 personele kadar',
            'Temel randevu yönetimi',
            'E-posta hatırlatmaları',
            'Mobil uygulama erişimi',
          ],
        },
        {
          name: 'Profesyonel',
          features: [
            '5 personele kadar',
            'Gelişmiş planlama',
            'SMS ve e-posta hatırlatmaları',
            'Çevrimiçi ödemeler',
            'Analiz paneli',
          ],
        },
        {
          name: 'Kurumsal',
          features: [
            'Sınırsız personel',
            'Çok şubeli yönetim',
            'Özel entegrasyonlar',
            'Öncelikli destek',
            'Gelişmiş raporlama',
          ],
        },
      ],
    },
    trust: {
      title: 'Önce Güvenlik ve Gizlilik',
      subtitle: 'AKRAN, veri güvenliği gözetilerek tasarlanmaktadır',
      compliance: 'KVKK ve GDPR Gözetilerek Tasarlanıyor',
      complianceText: 'KVKK ve GDPR ilkelerine uygun olarak yalnızca randevu için gerekli kişisel verilerin toplanması planlanmaktadır.',
      security: 'SSL ve Güvenli Altyapı',
      securityText: 'Canlı sistemde şifreli bağlantı (HTTPS) ve role göre erişim kullanılması planlanmaktadır.',
      audienceTitle: 'AKRAN Kimler İçin?',
      audiences: [
        {
          title: 'Berberler',
          text: 'Müşteriler telefon etmek yerine boş saatleri görüp saniyeler içinde randevu alır.',
        },
        {
          title: 'Kuaför ve Güzellik Salonları',
          text: 'Birden fazla çalışan ve farklı sürelerdeki hizmetler tek takvimde yönetilir.',
        },
        {
          title: 'Klinikler ve Danışmanlar',
          text: 'Aynı çalışana çakışan randevu verilmesi otomatik olarak engellenir.',
        },
      ],
    },
    cta: {
      primary: 'AKRAN Prototipini İnceleyin',
      description: 'AKRAN bir bitirme projesidir. Uygulamayı demo hesaplarla tarayıcıda deneyebilir veya kaynak kodlarını GitHub üzerinden inceleyebilirsiniz.',
      button: 'Uygulamayı Web\'de Aç',
      code: 'Kaynak Kodu',
    },
    newsletter: {
      title: 'Güncel Kalın',
      subtitle: 'En son haber ve güncellemeleri e-postanıza alın',
      placeholder: 'E-posta adresinizi girin',
      button: 'Abone Ol',
      success: 'Teşekkürler! (Demo form: e-posta gönderilmez ve kaydedilmez.)',
    },
    footer: {
      tagline: 'Modern işletmeler için akıllı randevu yönetimi.',
      company: 'Kurumsal',
      legal: 'Yasal',
      follow: 'Bizi Takip Edin',
      about: 'Hakkımızda',
      contact: 'İletişim',
      kvkk: 'KVKK / Gizlilik',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Koşulları',
      project: 'Bitirme projesi – İstanbul Beykent Üniversitesi, Bilgisayar Mühendisliği',
      team: 'Hazırlayanlar: Mustafa Yancı, Mustafa Ata · Danışman: Fuat Candan',
      rights: 'Tüm hakları saklıdır',
    },
    cookie: {
      text: 'Bu site yalnızca çerez tercihinizi tarayıcınızda saklar.',
      accept: 'Kabul Et',
      decline: 'Reddet',
    },
    chat: {
      title: 'Destek',
      welcome: 'Merhaba! Size nasıl yardımcı olabiliriz?',
      reply: 'Mesajınız için teşekkürler. Bu bir demo sohbettir, mesajlar kimseye iletilmez.',
      placeholder: 'Mesajınızı yazın...',
      send: 'Gönder',
    },
  },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => any
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('tr')

  // Daha önce seçilen dil tarayıcıda saklanır ve sayfa yenilense de korunur
  useEffect(() => {
    const savedLanguage = localStorage.getItem('akran-language')
    if (savedLanguage === 'en' || savedLanguage === 'tr') {
      setLanguageState(savedLanguage)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('akran-language', lang)
  }

  const t = (key: string): any => {
    const keys = key.split('.')
    let value: any = translations[language]

    for (const k of keys) {
      value = value?.[k]
    }

    return value || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
