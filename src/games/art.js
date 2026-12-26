// The drawings of the games, as SVG. Each is centered on 0,0 unless it fills the board.

export const GOLD = '#ffd45e'

export const GULL = '<g stroke="#33415c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M12-8C16-34 8-58-14-74c2 24-8 44-16 62z" fill="#9fb0c6"/><path d="M-36 2l-28-7 8 9-9 8 31 1z" fill="#e6ebf2"/><path d="M-40 4C-22-12 14-18 34-17c4-9 20-11 26-2 3 5 2 10-2 13C46 12 8 24-14 18-26 15-34 10-40 4z" fill="#fff"/><path d="M59-18l17 5q2 4-3 5l-15-1z" fill="#ffb01f"/><circle cx="51" cy="-15" r="2.600" fill="#1b1119" stroke="none"/><path d="M18-9C4-36-22-56-58-58c10 6 14 10 16 14-6-1-10 0-13 2 9 3 14 8 17 13-5 0-8 1-10 3 14 5 20 20 38 22 12 1 14-3 10-5z" fill="#c3cfdf"/><path d="M-58-58c10 6 14 10 16 14-6-1-10 0-13 2l11 5 6-14c-6-4-13-6-20-7z" fill="#33415c"/></g>'

export const AVOCADO = '<path d="M0-22c8 0 9 10 14 17 7 11 0 25-14 25s-21-14-14-25C-9-12-8-22 0-22z" fill="#2f5d2c"/><path d="M0-17c5 0 6 8 10 14 6 9 0 18-10 18s-16-9-10-18c4-6 5-14 10-14z" fill="#d9e98a"/><circle cy="5" r="7" fill="#8a4b22"/><circle cx="-2" cy="3" r="2" fill="#c98a5a"/>'

export const FROG = '<ellipse cy="13" rx="34" ry="8" fill="#3f9b52"/><ellipse cy="2" rx="20" ry="13" fill="#6cc24a"/><circle cx="-9" cy="-11" r="7" fill="#6cc24a"/><circle cx="9" cy="-11" r="7" fill="#6cc24a"/><circle cx="-9" cy="-12" r="4" fill="#fff"/><circle cx="9" cy="-12" r="4" fill="#fff"/><circle cx="-8" cy="-12" r="2"/><circle cx="10" cy="-12" r="2"/><path d="M-11 2q11 9 22 0" fill="none" stroke="#1f4d1a" stroke-width="2.500" stroke-linecap="round"/>'

const rays = [...Array(13)].map((_, index) => {
  const angle = index / 12 * Math.PI
  return `<path d="M180 330L${Math.round(180 + 500 * Math.cos(angle))} ${Math.round(330 - 500 * Math.sin(angle))}"/>`
}).join('')

const cloud = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="#fff" opacity=".8"><circle r="16"/><circle cx="20" cy="-8" r="20"/><circle cx="42" r="15"/><rect x="-14" width="70" height="15" rx="7"/></g>`

export const SKY = `<defs><linearGradient id="god-sky" x2="0" y2="1"><stop stop-color="#5a2a83"/><stop offset=".55" stop-color="#f2635e"/><stop offset="1" stop-color="#ffc27a"/></linearGradient><linearGradient id="god-column"><stop stop-color="#cfc3b4"/><stop offset=".4" stop-color="#fffaf0"/><stop offset="1" stop-color="#b9a994"/></linearGradient></defs><rect width="360" height="420" fill="url(#god-sky)"/><g stroke="#ffe9b0" stroke-width="10" opacity=".2">${rays}</g><circle cx="180" cy="335" r="62" fill="#ffe9b0"/><path d="M0 372V318l46-34 40 30 52-52 60 58 44-32 58 40 60-36v80z" fill="#a8436b" opacity=".55"/><g transform="translate(64 262)" fill="#ffe9b0" opacity=".75"><path d="M-26 0L0-13 26 0z"/><path d="M-24 2h48v3h-48zM-22 6h5v17h-5zM-11 6h5v17h-5zM6 6h5v17H6zM17 6h5v17h-5zM-27 23h54v4h-54z"/></g>${cloud(60, 96, 1)}${cloud(300, 60, 0.8)}`

export const WATER = '<rect y="372" width="360" height="48" fill="#2b7a78"/><path d="M0 373q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#7fd1c4" stroke-width="3"/>'

/** A column whose end is at 0,0 and that goes up from there, or down. */
export const column = (isUp) => {
  const length = isUp ? 'V-420' : 'V420'
  const scroll = isUp ? -13 : 13
  const flutes = [-14, -5, 5, 14].map((x) => `<path d="M${x} 0${length}" stroke="#a8987f" stroke-width="2" opacity=".6"/>`).join('')
  const scrolls = [-24, 24].map((x) => `<circle cx="${x}" cy="${scroll}" r="8" fill="#fffaf0" stroke="#b9a994" stroke-width="2"/><circle cx="${x}" cy="${scroll}" r="3" fill="#b9a994"/>`).join('')
  return `<path d="M-23 0${length}H23V0z" fill="url(#god-column)"/>${flutes}<rect x="-31" y="${isUp ? -12 : 0}" width="62" height="12" rx="2" fill="#fffaf0" stroke="#b9a994"/>${scrolls}`
}

export const BIRD = '<g transform="scale(.44)" stroke="#1b1119" stroke-width="2.5" stroke-linejoin="round"><path d="M-30 0C-60-52-98-46-110-30c14 2 12 8 6 12 12 0 12 6 8 12 14-2 14 6 12 12 20 0 40 4 54-6z" fill="#20507f"/><path d="M30 0C60-52 98-46 110-30c-14 2-12 8-6 12-12 0-12 6-8 12-14-2-14 6-12 12-20 0-40 4-54-6z" fill="#20507f"/><path d="M-14 44l-10 26 14-8 10 12 10-12 14 8-10-26z" fill="#173c61"/><ellipse cy="14" rx="36" ry="40" fill="#2f6fb0"/><ellipse cy="26" rx="22" ry="25" fill="#e8eef5"/><circle cy="-28" r="25" fill="#2f6fb0"/><circle cx="-10" cy="-32" r="8" fill="#fff"/><circle cx="10" cy="-32" r="8" fill="#fff"/><circle cx="-8" cy="-30" r="3"/><circle cx="8" cy="-30" r="3"/><path d="M-20-44l16 7M20-44L4-37" stroke-width="4" stroke-linecap="round"/><path d="M-10-20h20L0-2z" fill="#f5a623"/><path d="M-5 4h10l-3 8 5 20-7 9-7-9 5-20z" fill="#c4262e" stroke-width="1.5"/></g>'

const SKINS = ['#6b3f24', '#8a5432', '#4d2b18', '#a0683f']
const SIGNS = { 3: 'STRIKE', 8: 'FAIR PAY' }

/** One of the workers. The first leads with a megaphone, and a few carry signs. */
export const worker = (index) => {
  const sign = SIGNS[index % 10]
  const width = sign ? sign.length * 7.2 + 6 : 0
  return `<ellipse cy="17" rx="13" ry="4" opacity=".25"/>${sign ? `<path d="M12 14V-14" stroke="#6b4a2b" stroke-width="3"/><rect x="${12 - width / 2}" y="-34" width="${width}" height="20" rx="2" fill="#fff" stroke="#1b1119" stroke-width="1.5"/><text x="12" y="-20" font-size="9.5" font-weight="900" fill="#c4262e" text-anchor="middle">${sign}</text>` : ''}<path d="M-12 16v-7q0-9 12-9t12 9v7z" fill="${index ? '#2f5f9e' : '#c4262e'}"/><circle cy="-5" r="9" fill="${SKINS[index % 4]}"/><path d="M-10-7a10 10 0 0 1 20 0z" fill="#ffcf33" stroke="#a87900"/><path d="M-13-7h26" stroke="#a87900" stroke-width="2.5" stroke-linecap="round"/><circle cx="-3" cy="-3" r="1.3"/><circle cx="3" cy="-3" r="1.3"/>${index ? '' : '<path d="M10 4l14-7v14z" fill="#fff" stroke="#1b1119" stroke-width="1.5"/>'}`
}

export const FOODS = [
  '<path d="M-6 3a6 6 0 0 1 12 0z" fill="#e9a04b"/><rect x="-6" y="3" width="12" height="2.500" rx="1" fill="#7a3f1d"/>',
  '<circle r="5.500" fill="#fff"/><circle r="2.600" fill="#ffc62e"/>',
  '<path d="M-6 3q6 4 12-5" fill="none" stroke="#e2574c" stroke-width="3.500" stroke-linecap="round"/>',
]

export const rat = (color) => `<path d="M10 7q10 2 7-8" fill="none" stroke="#e79aa8" stroke-width="2.500" stroke-linecap="round"/><circle cx="-6" cy="-9" r="5" fill="${color}"/><circle cx="6" cy="-9" r="5" fill="${color}"/><circle cx="-6" cy="-9" r="2.500" fill="#e79aa8"/><circle cx="6" cy="-9" r="2.500" fill="#e79aa8"/><path d="M-11 10q-1-19 11-19t11 19z" fill="${color}"/><circle cx="-4" cy="-2" r="2" fill="#d1132b"/><circle cx="4" cy="-2" r="2" fill="#d1132b"/><circle cy="3" r="2" fill="#e79aa8"/><path d="M-2 6v3h4V6z" fill="#fff"/>`

export const CAT = '<circle r="15" fill="#ffb347" opacity=".25"/><path d="M-10-3l-1-10 7 4h8l7-4-1 10q1 13-10 13T-10-3z" fill="#ff9d2e"/><circle cx="-4" cy="-1" r="1.800"/><circle cx="4" cy="-1" r="1.800"/><path d="M-2 3h4L0 5z" fill="#5a2110"/><path d="M-13 2l6 1M13 2L7 3" stroke="#fff"/>'

/** Eats to the right. */
export const BOXER = '<path d="M12-8A14 14 0 1 0 12 8L1 0z" fill="#8a5432"/><path d="M12-8A14 14 0 0 0-13-4L-6-3 1 0z" fill="#d1132b"/><circle cx="1" cy="-6" r="2" fill="#fff"/>'

export const SOAP = '<rect x="-15" y="-9" width="30" height="18" rx="8" fill="#ff9fc0" stroke="#c2557f" stroke-width="2"/><rect x="-9" y="-4" width="18" height="8" rx="4" fill="none" stroke="#fff" stroke-width="1.500"/>'

export const WASHBOARD = `<rect x="-48" width="96" height="20" rx="5" fill="#a8683a" stroke="#5f3517" stroke-width="2"/><rect x="-39" y="4" width="78" height="12" rx="2" fill="#dfe7ee"/>${[...Array(10)].map((_, index) => `<path d="M${-34 + index * 7.5} 4v12" stroke="#8a9aa8" stroke-width="2.5"/>`).join('')}`

/** The bucket stands at 0,0, with the soap that's left sticking out. */
export const bucket = (bars) => `${[-11, 11].slice(0, bars).map((x) => `<g transform="translate(${x} -48) rotate(${-80 - x * 1.8})">${SOAP}</g>`).join('')}<g transform="translate(-312 -406)"><path d="M282 356h60l-7 46q-23 7-46 0z" fill="#3f7fc4" stroke="#1f4a7a" stroke-width="2.500"/><ellipse cx="312" cy="356" rx="30" ry="6" fill="none" stroke="#1f4a7a" stroke-width="2.500"/><path d="M283 360q29 38 58 0" fill="none" stroke="#dfe7ee" stroke-width="3"/></g>`

const bubbles = [[34, 200, 15], [52, 330, 9], [20, 268, 5], [318, 190, 9], [336, 232, 15], [306, 150, 5], [120, 350, 15], [210, 330, 9], [250, 372, 5], [70, 390, 9], [180, 8, 9], [20, 20, 9], [340, 24, 5]]
export const SUDS = `<rect width="360" height="420" fill="#8fd0e0"/>${bubbles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".28"/>`).join('')}`

export const SHIRT = '<path d="M132 17C150 47 210 47 228 17L288 20 316 38 341 58V120H287V285Q287 292 280 292H80Q73 292 73 285V120H19V58L44 38 72 20Z" fill="#5a2038" stroke="#e9b949" stroke-width="3" stroke-linejoin="round"/><path d="M126 21C146 55 214 55 234 21" fill="none" stroke="#e9b949" stroke-dasharray="4 3" opacity=".7"/>'

const DIRT = ['#8a6238', '#9a7044', '#7a5530', '#a67c4e']
/** A brick of dirt with its corner at 0,0. */
export const dirt = (width, index) => `<rect x="1" y="1" width="${width - 2}" height="17" rx="3" fill="${DIRT[index * 7 % 4]}" stroke="#5c3e24" stroke-width="1.2"/><path d="M5 4.5h${width - 10}" stroke="#d0a878" stroke-width="1.5" opacity=".6"/>${[1, 2, 3].map((spot) => `<circle cx="${6 + (index * 13 + spot * 17) % (width - 12)}" cy="${8 + (index * 5 + spot * 3) % 7}" r="${1 + spot % 2 * 0.7}" fill="#4d3219" opacity=".7"/>`).join('')}`

// Neat bundles of traces in the corners, as on a real circuit board.
const traces = [...Array(5)].map((_, index) => {
  const x = 30 + index * 9
  const y = 92 - index * 9
  return `<path d="M${x - 20} 0V${46 - index * 3.6}L${x} ${66 - index * 3.6}V${y}"/><circle cx="${x}" cy="${y}" r="3.2" fill="#101a45"/>`
}).join('')
export const CIRCUIT = `<defs><radialGradient id="lost-board" cx=".5" cy=".35" r=".9"><stop stop-color="#243a86"/><stop offset="1" stop-color="#101a45"/></radialGradient><filter id="lost-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="360" height="420" fill="url(#lost-board)"/><g fill="none" stroke="#3b56b0" stroke-width="2" opacity=".55">${traces}</g><g font-size="9" font-weight="600" fill="#5b77d6" letter-spacing="1"><text x="14" y="412">NYU-2019</text><text x="347" y="412" text-anchor="end">TA-160</text></g><rect x="67" y="117" width="285" height="285" rx="14" fill="#0a1130"/>`

const symbols = [
  '<circle r="15"/><path d="M-22 0h15M-7-8V8M-7-3l12-7v-9M-7 3l12 7v9"/>',
  '<path d="M-9-14v28c32 0 32-28 0-28zM-21-7h12M-21 7h12M15 0h7"/>',
  '<path d="M-22 0h7l3-8 6 16 6-16 6 16 3-8h13"/>',
  '<path d="M-21 0h16M5 0h16M-5-12v24M5-12v24"/>',
]
/** What decorates the tiles without a wire: a transistor, a gate, a resistor or a capacitor. */
export const symbol = (index) => `<g fill="none" stroke="#33489a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${symbols[index % 4]}</g>`
