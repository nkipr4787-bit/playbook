import { readFileSync } from 'node:fs'
import sharp from 'sharp'

export async function GET() {
  const mark = readFileSync('public/mark.svg', 'utf8')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="sky" x2="1" y2="1">
      <stop stop-color="#eef7ff"/><stop offset="1" stop-color="#bdceff"/>
    </linearGradient></defs>
    <rect width="1200" height="630" fill="url(#sky)"/>
    <circle cx="1110" cy="30" r="360" fill="#ffffff" opacity=".28"/>
    <circle cx="90" cy="610" r="360" fill="#1265f5" opacity=".09"/>
    <ellipse cx="600" cy="315" rx="685" ry="242" transform="rotate(-13 600 315)" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>
    <g transform="translate(240 235) scale(4)">${mark}</g>
    <text x="428" y="362" font-family="sans-serif" font-weight="bold" font-size="120" letter-spacing="-6" fill="#15161b">Playbook</text>
  </svg>`
  const png = await sharp(Buffer.from(svg)).png().toBuffer()
  return new Response(png, { headers: { 'Content-Type': 'image/png' } })
}
