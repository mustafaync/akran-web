/** @type {import('next').NextConfig} */

// Üretim ortamı (Netlify) dinamik çalışır: işletme sayfaları istek anında üretilir.
// PAGES_BASE_PATH verilirse (eski GitHub Pages yayını) statik çıktı üretilir.
const basePath = process.env.PAGES_BASE_PATH || ''

const nextConfig = {
  reactStrictMode: true,
  ...(basePath ? { output: 'export' } : {}),
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  env: {
    // Netlify derlemede URL değişkenini otomatik verir (sitenin ana adresi)
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'https://mustafaync.github.io/akran-web',
  },
}

module.exports = nextConfig
