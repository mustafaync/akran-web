// Derleme sırasında (sunucu tarafında) herkese açık işletme verisini Supabase'den okur.
// Erişilemezse örnek işletme adlarıyla devam eder; böylece derleme hiçbir zaman bu yüzden durmaz.
import { SUPABASE_KEY, SUPABASE_REST, slugify } from './site'

export interface PublicBusiness {
  id: string
  name: string
  slug: string
  category: string
  address: string
  phone: string
  description: string
  rating: number
  services: { name: string; duration: number; price: number }[]
}

const FALLBACK = ['Makas Berber', 'Saç Tasarım Kuaför', 'Işıltı Güzellik Salonu', 'Usta Berber Salonu']

export async function fetchPublicBusinesses(): Promise<PublicBusiness[]> {
  try {
    const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
    const [b, s] = await Promise.all([
      fetch(`${SUPABASE_REST}/businesses?select=*&active=eq.true&order=id`, { headers }).then((r) => r.json()),
      fetch(`${SUPABASE_REST}/services?select=*&order=id`, { headers }).then((r) => r.json()),
    ])
    if (!Array.isArray(b) || !Array.isArray(s)) throw new Error('beklenmeyen yanıt')
    return b.map((x: any) => ({
      id: x.id,
      name: x.name,
      slug: slugify(x.name),
      category: x.category,
      address: x.address,
      phone: x.phone,
      description: x.description,
      rating: Number(x.rating),
      services: s.filter((y: any) => y.business_id === x.id).map((y: any) => ({ name: y.name, duration: y.duration, price: Number(y.price) })),
    }))
  } catch {
    return FALLBACK.map((name) => ({ id: '', name, slug: slugify(name), category: '', address: '', phone: '', description: '', rating: 0, services: [] }))
  }
}
