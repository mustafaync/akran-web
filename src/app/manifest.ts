import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AKRAN – Akıllı Kolay Randevu',
    short_name: 'AKRAN',
    description: 'Online randevu sistemi',
    start_url: '.',
    display: 'standalone',
    background_color: '#101010',
    theme_color: '#A3FF12',
    icons: [{ src: 'images/logo1.png', sizes: 'any', type: 'image/png' }],
  }
}
