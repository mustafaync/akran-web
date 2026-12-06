'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useLanguage } from '@/lib/language-context'

export default function Blog() {
  const { language } = useLanguage()

  const blogPosts = [
    {
      id: 1,
      titleEn: '10 Ways to Reduce No-Shows',
      titleTr: 'Gelmeyen Müşteri Sayısını Azaltmanın 10 Yolu',
      descriptionEn: 'Practical methods to reduce appointment no-shows and improve your business efficiency.',
      descriptionTr: 'Randevuya gelmeyen müşteri sayısını azaltmak ve işletme verimliliğini artırmak için uygulanabilecek yöntemler.',
    },
    {
      id: 2,
      titleEn: 'The Future of Appointment Scheduling',
      titleTr: 'Randevu Planlamanın Geleceği',
      descriptionEn: 'Discover how AI and automation are transforming the appointment scheduling industry.',
      descriptionTr: 'Yapay zekâ ve otomasyonun randevu planlamayı nasıl değiştirdiğini keşfedin.',
    },
    {
      id: 3,
      titleEn: 'Why Online Booking Helps Hair Salons',
      titleTr: 'Kuaför Salonları İçin Online Randevunun Faydaları',
      descriptionEn: 'How showing free times online can reduce phone traffic and double bookings in busy salons.',
      descriptionTr: 'Boş saatleri çevrimiçi göstermenin yoğun salonlarda telefon trafiğini ve çakışan randevuları nasıl azaltabileceği.',
    },
  ]

  return (
    <main>
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
            Blog
          </h1>
          <p className="text-xl text-gray-600">
            {language === 'en' 
              ? 'Tips and ideas about appointment management'
              : 'Randevu yönetimi üzerine ipuçları ve fikirler'}
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-akran-300 hover:shadow-lg transition">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {language === 'en' ? post.titleEn : post.titleTr}
                </h2>
                <p className="text-gray-600 mb-4">
                  {language === 'en' ? post.descriptionEn : post.descriptionTr}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{language === 'en' ? 'AKRAN Team' : 'AKRAN Ekibi'}</span>
                  <span className="text-akran-600 font-semibold">
                    {language === 'en' ? 'Full article coming soon' : 'Yazının tamamı yakında'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
