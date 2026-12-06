/** @type {import('next').NextConfig} */

// GitHub Pages için statik çıktı (out/ klasörü) üretilir.
// Site https://mustafaync.github.io/akran-web adresinde yayınlandığı için
// yayın sırasında PAGES_BASE_PATH="/akran-web" verilir. Yerelde boş kalır.
const basePath = process.env.PAGES_BASE_PATH || ''

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
}

module.exports = nextConfig
