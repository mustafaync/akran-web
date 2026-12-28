import Link from 'next/link'
import { Shell, PageHead, Section } from '@/components/shell'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('İletişim | AKRAN', 'AKRAN ekibiyle iletişime geçmek için destek sayfası ve proje bağlantıları.', '/iletisim/')

export default function Page() {
  return (
    <Shell>
      <PageHead kicker="İletişim" title="Bize ulaşın" lead="Resmî adres, telefon ve e-posta bilgileri henüz yayınlanmamıştır; hazır olduğunda bu sayfaya eklenecektir." />
      <Section>
        <div className="grid sm:grid-cols-2 gap-5">
          <Link href="/support/" className="rounded-2xl border border-gray-200 p-6 hover:border-lime-400"><h2 className="font-bold text-lg">Destek ve canlı sohbet</h2><p className="text-gray-600 mt-1">Sorularınız için destek sayfasını kullanın.</p></Link>
          <a href="https://github.com/mustafaync/akran-web/issues" className="rounded-2xl border border-gray-200 p-6 hover:border-lime-400"><h2 className="font-bold text-lg">Hata bildir</h2><p className="text-gray-600 mt-1">GitHub üzerinden hata veya öneri bildirebilirsiniz.</p></a>
        </div>
      </Section>
    </Shell>
  )
}
