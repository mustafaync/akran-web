import Link from 'next/link'
import { Shell } from '@/components/shell'

export default function NotFound() {
  return (
    <Shell>
      <div className="max-w-3xl mx-auto px-4 py-28 text-center">
        <p className="text-6xl font-black text-lime-400">404</p>
        <h1 className="mt-3 text-3xl font-black">Sayfa bulunamadı</h1>
        <p className="mt-3 text-gray-600">Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.</p>
        <div className="mt-6 flex gap-3 justify-center"><Link href="/" className="px-6 py-3 rounded-xl bg-lime-400 font-bold">Ana sayfa</Link><Link href="/isletmeler/" className="px-6 py-3 rounded-xl border border-gray-300 font-semibold">İşletmeler</Link></div>
      </div>
    </Shell>
  )
}
