// Stable FNV-1a seed, folded so the high bits also influence palette selection.
export function slugHash(slug) {
  let hash = 2166136261
  for (const char of slug) hash = Math.imul(hash ^ char.codePointAt(0), 16777619)
  return (hash ^ (hash >>> 16)) >>> 0
}

// Each path is drawn on the same 24-unit grid. Unknown categories get a stack of layers.
const glyphs = [
  [
    /startup|entrepreneur|launch/,
    'M8 12Q12 2 22 2Q22 12 12 16ZM8 12H3Q4 7 11 7M12 16V21Q17 20 17 13M8 17Q7 21 3 21Q3 17 7 16M17 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0',
  ],
  [/learning|study/, 'M12 7Q8 4 2 5V19Q8 18 12 21Q16 18 22 19V5Q16 4 12 7V21'],
  [/education|teaching/, 'M1 9L12 4L23 9L12 14ZM5 11V17Q12 22 19 17V11M23 9V16'],
  [/marketing|advertis/, 'M3 10V14Q3 16 5 16H9L19 21V3L9 8H5Q3 8 3 10ZM9 8V16M6 16L7 21M22 10V14'],
  [/productiv|habit|planning/, 'M21 14A9 9 0 1 1 16 4M8 11L12 15L22 5'],
  [/sales|growth|analytics/, 'M2 18L9 11L13 15L22 6M15 6H22V13'],
  [
    /design|\bart\b|craft|creativ/,
    'M3 21L6 9L17 3L21 7L15 18ZM3 21L10 14M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0M14 5L19 10',
  ],
  [/writ|content|journal/, 'M4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20L3 21ZM14 6L18 10M14 21H21'],
  [/code|coding|develop|program|software|tech/, 'M7 7L2 12L7 17M17 7L22 12L17 17M14 4L10 20'],
  [
    /finance|invest|money/,
    'M3 7H19Q21 7 21 9V18Q21 20 19 20H5Q3 20 3 18V7Q3 5 5 5L16 3V7M21 11H16A2.5 2.5 0 0 0 16 16H21',
  ],
  [
    /career|business|work/,
    'M9 7V5Q9 3 11 3H13Q15 3 15 5V7M5 7H19Q22 7 22 10V17Q22 20 19 20H5Q2 20 2 17V10Q2 7 5 7ZM2 12Q12 16 22 12M12 13V16',
  ],
  [
    /leadership|team|people/,
    'M13 8a4 4 0 1 1-8 0a4 4 0 1 1 8 0M2 20Q2 15 9 15T16 20M17 4Q23 8 17 12M18 15Q22 16 22 20',
  ],
  [
    /health|fitness|wellness/,
    'M12 21Q2 14 2 9C2 3 9 2 12 6C15 2 22 3 22 9Q22 14 12 21ZM3 12H8L10 9L13 15L15 12H21',
  ],
  [/video|film|media/, 'M6 4H18Q22 4 22 8V16Q22 20 18 20H6Q2 20 2 16V8Q2 4 6 4ZM10 8L16 12L10 16Z'],
  [
    /music|audio/,
    'M9 17V6L21 3V14M9 17a3.5 3 0 1 1-7 0a3.5 3 0 1 1 7 0M21 14a3.5 3 0 1 1-7 0a3.5 3 0 1 1 7 0',
  ],
  [/research|science/, 'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10ZM15 15L21 21'],
]
const layers = 'M2 8L12 3L22 8L12 13ZM2 12L12 17L22 12M2 16L12 21L22 16'
const hues = [220, 339, 163, 291, 41, 188, 16, 253, 204, 134]

export function categoryPath(category = '') {
  const name = category.toLowerCase()
  return glyphs.find(([pattern]) => pattern.test(name))?.[1] ?? layers
}

// Only numbers and local path constants enter this markup, never catalogue text.
export function coverSVG({ slug, category }) {
  const seed = slugHash(slug || '')
  const hue = hues[(seed >>> 17) % hues.length]
  const glyph = categoryPath(category)
  const radius = 85 + ((seed >>> 8) % 70)
  const angle = ((seed >>> 18) % 90) - 45
  const offset = (seed >>> 24) % 80
  return `<svg class="cover" aria-hidden="true" viewBox="0 0 320 176" style="--h:${hue};--tilt:${angle + 135}deg">
    <g transform="rotate(${angle} 160 88)">
      <circle cx="${offset}" cy="166" r="${radius}" fill="currentColor" opacity=".1"/>
      <circle cx="${310 - offset}" cy="6" r="${180 - radius / 2}" fill="white" opacity=".19"/>
      <ellipse cx="160" cy="88" rx="${145 + offset}" ry="66" fill="none" stroke="white" stroke-opacity=".38" stroke-width="1"/>
    </g>
    <rect class="tile" x="113" y="41" width="94" height="94" rx="26"/>
    <path transform="translate(132 60) scale(2.333)" d="${glyph}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65"/>
  </svg>`
}
