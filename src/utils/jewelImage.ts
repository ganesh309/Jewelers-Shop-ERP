// Generates elegant inline-SVG jewellery imagery as data URIs so the demo
// never depends on external image URLs.

type JewelKind =
  | 'ring'
  | 'chain'
  | 'necklace'
  | 'earrings'
  | 'bangle'
  | 'bracelet'
  | 'pendant'
  | 'anklet'
  | 'articles'
  | 'coin'

const palettes: Record<string, { metal: string; metalDark: string; bg1: string; bg2: string }> = {
  gold: { metal: '#D4AF5A', metalDark: '#9C7832', bg1: '#FBF7EC', bg2: '#F1E7CE' },
  silver: { metal: '#B9BEC7', metalDark: '#8A9099', bg1: '#F6F7F9', bg2: '#E7EAEE' },
  diamond: { metal: '#D8DEE8', metalDark: '#A8B2C0', bg1: '#F7F8FB', bg2: '#E9ECF4' },
}

function stone(cx: number, cy: number, r: number, sparkle = true): string {
  return `
    <polygon points="${cx},${cy - r} ${cx + r * 0.85},${cy - r * 0.3} ${cx + r * 0.55},${cy + r * 0.8} ${cx - r * 0.55},${cy + r * 0.8} ${cx - r * 0.85},${cy - r * 0.3}"
      fill="#EAF1F8" stroke="#B9C6D6" stroke-width="1.5"/>
    <polygon points="${cx},${cy - r} ${cx + r * 0.85},${cy - r * 0.3} ${cx},${cy + r * 0.1} " fill="#FFFFFF" opacity="0.75"/>
    ${sparkle ? `<circle cx="${cx + r * 0.9}" cy="${cy - r * 0.9}" r="2.2" fill="#fff" opacity="0.9"/>` : ''}
  `
}

function shapeFor(kind: JewelKind, m: string, md: string): string {
  switch (kind) {
    case 'ring':
      return `<circle cx="80" cy="92" r="34" fill="none" stroke="${m}" stroke-width="11"/>
        <circle cx="80" cy="92" r="34" fill="none" stroke="${md}" stroke-width="3" stroke-dasharray="4 10" opacity="0.55"/>
        ${stone(80, 46, 15)}`
    case 'chain':
      return `<path d="M 28 40 Q 80 140 132 40" fill="none" stroke="${m}" stroke-width="9" stroke-linecap="round"/>
        <path d="M 28 40 Q 80 140 132 40" fill="none" stroke="${md}" stroke-width="3" stroke-dasharray="3 8" opacity="0.6"/>`
    case 'necklace':
      return `<path d="M 24 36 Q 80 118 136 36" fill="none" stroke="${m}" stroke-width="8" stroke-linecap="round"/>
        <path d="M 60 82 L 80 100 L 100 82" fill="none" stroke="${m}" stroke-width="6" stroke-linecap="round"/>
        ${stone(80, 116, 13)}`
    case 'earrings':
      return `<circle cx="55" cy="58" r="12" fill="none" stroke="${m}" stroke-width="6"/>
        <circle cx="105" cy="58" r="12" fill="none" stroke="${m}" stroke-width="6"/>
        <path d="M 55 70 L 55 92" stroke="${m}" stroke-width="5" stroke-linecap="round"/>
        <path d="M 105 70 L 105 92" stroke="${m}" stroke-width="5" stroke-linecap="round"/>
        ${stone(55, 104, 10, false)}
        ${stone(105, 104, 10)}`
    case 'bangle':
      return `<ellipse cx="80" cy="80" rx="42" ry="42" fill="none" stroke="${m}" stroke-width="12"/>
        <ellipse cx="80" cy="80" rx="42" ry="42" fill="none" stroke="${md}" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.6"/>`
    case 'bracelet':
      return `<ellipse cx="80" cy="82" rx="44" ry="34" fill="none" stroke="${m}" stroke-width="9"/>
        <circle cx="80" cy="116" r="8" fill="${m}"/>
        <circle cx="80" cy="116" r="3.5" fill="#fff" opacity="0.7"/>`
    case 'pendant':
      return `<path d="M 48 30 Q 80 62 112 30" fill="none" stroke="${m}" stroke-width="5"/>
        <path d="M 80 48 L 80 66" stroke="${m}" stroke-width="4"/>
        ${stone(80, 92, 22)}`
    case 'anklet':
      return `<path d="M 26 74 Q 80 116 134 74" fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="52" cy="94" r="4" fill="${m}"/><circle cx="80" cy="101" r="4" fill="${m}"/><circle cx="108" cy="94" r="4" fill="${m}"/>`
    case 'articles':
      return `<path d="M 52 110 L 60 60 Q 80 48 100 60 L 108 110 Z" fill="${m}" opacity="0.9"/>
        <ellipse cx="80" cy="110" rx="28" ry="7" fill="${md}"/>
        <ellipse cx="80" cy="57" rx="20" ry="6" fill="none" stroke="${md}" stroke-width="3"/>`
    case 'coin':
      return `<circle cx="80" cy="80" r="38" fill="${m}"/>
        <circle cx="80" cy="80" r="30" fill="none" stroke="${md}" stroke-width="2" stroke-dasharray="3 4"/>
        <text x="80" y="88" text-anchor="middle" font-family="Georgia" font-size="26" fill="${md}">₹</text>`
  }
}

export function jewelImage(kind: JewelKind, metal: 'gold' | 'silver' | 'diamond' = 'gold'): string {
  const p = palettes[metal]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <defs>
      <radialGradient id="bg" cx="50%" cy="38%" r="80%">
        <stop offset="0%" stop-color="${p.bg1}"/><stop offset="100%" stop-color="${p.bg2}"/>
      </radialGradient>
    </defs>
    <rect width="160" height="160" rx="18" fill="url(#bg)"/>
    ${shapeFor(kind, p.metal, p.metalDark)}
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export function barcodeSvg(code: string): string {
  let seed = 0
  for (const c of code) seed = (seed * 31 + c.charCodeAt(0)) % 9973
  let bars = ''
  let x = 8
  for (let i = 0; i < 32; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648
    const w = 1 + (seed % 3)
    if (i % 2 === 0) bars += `<rect x="${x}" y="6" width="${w}" height="40" fill="#2E2A25"/>`
    x += w + 1.5
  }
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x + 8} 62"><rect width="${x + 8}" height="62" fill="white"/>${bars}<text x="${(x + 8) / 2}" y="58" text-anchor="middle" font-family="monospace" font-size="9" fill="#2E2A25">${code}</text></svg>`,
  )}`
}

export function qrSvg(data: string): string {
  let seed = 0
  for (const c of data) seed = (seed * 31 + c.charCodeAt(0)) % 9973
  const n = 17
  let cells = ''
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      seed = (seed * 1103515245 + 12345) % 2147483648
      const inFinder =
        (r < 5 && c < 5) || (r < 5 && c >= n - 5) || (r >= n - 5 && c < 5)
      if (inFinder) continue
      if (seed % 100 < 46) cells += `<rect x="${c * 4 + 4}" y="${r * 4 + 4}" width="4" height="4" fill="#2E2A25"/>`
    }
  }
  const finder = (x: number, y: number) =>
    `<rect x="${x}" y="${y}" width="20" height="20" fill="#2E2A25"/><rect x="${x + 3}" y="${y + 3}" width="14" height="14" fill="#fff"/><rect x="${x + 6}" y="${y + 6}" width="8" height="8" fill="#2E2A25"/>`
  const size = n * 4 + 8
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="white"/>${cells}${finder(4, 4)}${finder(size - 24, 4)}${finder(4, size - 24)}</svg>`,
  )}`
}
