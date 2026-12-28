import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('Hakkımızda | AKRAN – Akıllı Kolay Randevu', 'AKRAN, randevuyla çalışan işletmeler için geliştirilen akıllı ve kolay bir randevu sistemidir.', '/hakkimizda/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="Hakkımızda" title="AKRAN – Akıllı Kolay Randevu" />
      <Section className="space-y-4 text-gray-700 text-lg">
        <p>AKRAN, randevuyla çalışan işletmelerin randevularını çevrimiçi yönetebilmesi ve müşterilerin aynı yerden kolayca randevu alabilmesi için geliştirilen bir platformdur.</p>
        <p>Web sitesi ve Android uygulaması aynı veritabanını kullanır. Böylece bir yerde alınan randevu diğerinde de görünür.</p>
        <p>Platform geliştirilmeye devam etmektedir. Henüz hazır olmayan özellikleri hazırmış gibi göstermiyoruz.</p>
      </Section>
    </Shell>
  )
}
