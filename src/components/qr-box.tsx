'use client'

import QRCode from 'qrcode'
import { useEffect, useState } from 'react'

// Verilen adres için QR kod üretir; PNG, SVG indirme ve yazdırma destekler.
export function QrBox({ url, name }: { url: string; name: string }) {
  const [svg, setSvg] = useState('')
  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 1, width: 220 }).then(setSvg).catch(() => setSvg(''))
  }, [url])

  const download = (href: string, file: string) => {
    const a = document.createElement('a')
    a.href = href
    a.download = file
    a.click()
  }
  const png = async () => download(await QRCode.toDataURL(url, { margin: 2, width: 800 }), `${name}-qr.png`)
  const svgDl = () => download(URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), `${name}-qr.svg`)

  return (
    <div className="rounded-2xl border border-gray-200 p-5 bg-white inline-block print:border-0">
      <div className="w-[220px] h-[220px]" dangerouslySetInnerHTML={{ __html: svg }} aria-label={`${name} randevu QR kodu`} role="img" />
      <div className="mt-3 flex gap-2 text-sm print:hidden">
        <button onClick={png} className="px-3 py-2 rounded-lg bg-black text-white font-semibold">PNG</button>
        <button onClick={svgDl} className="px-3 py-2 rounded-lg bg-black text-white font-semibold">SVG</button>
        <button onClick={() => window.print()} className="px-3 py-2 rounded-lg border border-gray-300 font-semibold">Yazdır</button>
      </div>
    </div>
  )
}
