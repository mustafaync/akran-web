import { pageMeta } from '@/lib/seo'
import { Discover } from './discover'

export const metadata = pageMeta('İşletmeler | AKRAN Online Randevu', 'Berber, kuaför ve güzellik salonlarını keşfedin; hizmet, fiyat ve çalışma saatlerine göre arayıp online randevu alın.', '/isletmeler/')

export default function Page() {
  return <Discover />
}
