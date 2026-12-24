// Builds every version of the club logo from ONE design.
//
//   cd frontend && npm run logos
//
// Writes the files to frontend/public/brand/ and copies them to backend/public/brand/.
// It also replaces backend/public/img/logo.png and logo.jpg, which the Laravel pages use.
// To change the logo, edit the colours or drawings below and run the command again.
// Full explanation: docs/changes/003-logo-redesign.md

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import opentype from 'opentype.js'

// ---------- Settings ----------

const colors = {
  navy950: '#03153a',
  navy900: '#031a47',
  navy800: '#033392',
  navy600: '#0a3ea8',
  gold400: '#f8d408',
  gold500: '#ffc107',
  white: '#ffffff',
  blue100: '#dbeafe',
}

const frontendBrand = path.resolve('public/brand')
const backendPublic = path.resolve('../backend/public')

const fontsFolder = path.resolve('node_modules/@fontsource/montserrat/files')
const boldFont = loadFont('montserrat-latin-800-normal.woff')
const mediumFont = loadFont('montserrat-latin-500-normal.woff')

function loadFont(fileName) {
  const buffer = fs.readFileSync(path.join(fontsFolder, fileName))
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength))
}

// ---------- The icon in the middle: cloud + circuit + light bulb ----------
// Drawn on a small grid (about 180 × 150). Its centre is at (104, 120).
// "strokeWidth" makes the lines thicker for small sizes.

function icon(strokeWidth) {
  const line = `fill="none" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"`
  return `
    <g ${line} stroke="${colors.white}">
      <!-- cloud -->
      <path d="M112 140 H42 A28 28 0 0 1 40 84 A36 36 0 0 1 96 58" />
      <!-- wifi waves inside the cloud -->
      <path d="M86 132 A12 12 0 0 1 98 120" />
      <path d="M74 132 A24 24 0 0 1 98 108" />
      <!-- circuit lines with their end points -->
      <path d="M112 140 V176" />
      <circle cx="112" cy="186" r="9" />
      <path d="M78 140 V162 H58" />
      <circle cx="48" cy="162" r="9" />
      <!-- filament -->
      <path d="M150 140 V126 A6 6 0 0 1 162 126 V140" />
    </g>
    <circle cx="98" cy="132" r="${strokeWidth * 0.55}" fill="${colors.white}" />
    <g ${line} stroke="${colors.gold400}">
      <!-- light bulb -->
      <path d="M144 150 V140 C144 130 126 122 126 98 A30 30 0 1 1 186 98 C186 122 168 130 168 140 V150 Z" />
      <path d="M146 162 H166" />
      <path d="M150 174 H162" />
      <!-- light rays -->
      <path d="M156 54 V42" />
      <path d="M186 68 L194 60" />
      <path d="M126 68 L118 60" />
    </g>`
}

// Places the icon at the centre of a 512 × 512 logo, at the given size
function placedIcon(scale, strokeWidth) {
  return `<g transform="translate(256 256) scale(${scale}) translate(-104 -120)">${icon(strokeWidth)}</g>`
}

// ---------- Text helpers (letters are turned into shapes, so no font is needed to view the logo) ----------

// Text written around a circle: on the top half (reads left to right) or the bottom half
function textOnCircle(text, { size, radius, bottom = false, letterSpacing = 0, color }) {
  const scale = size / boldFont.unitsPerEm
  const glyphs = boldFont.stringToGlyphs(text)
  const widths = glyphs.map((glyph) => glyph.advanceWidth * scale)
  const totalLength = widths.reduce((sum, w) => sum + w, 0) + letterSpacing * (glyphs.length - 1)
  const middleAngle = bottom ? Math.PI / 2 : -Math.PI / 2
  const direction = bottom ? -1 : 1

  let walked = 0
  const paths = glyphs.map((glyph, i) => {
    const center = walked + widths[i] / 2
    walked += widths[i] + letterSpacing

    const angle = middleAngle + direction * (center - totalLength / 2) / radius
    const x = 256 + radius * Math.cos(angle)
    const y = 256 + radius * Math.sin(angle)
    const rotation = (angle * 180) / Math.PI + (bottom ? -90 : 90)
    const d = glyph.getPath(-widths[i] / 2, 0, size).toPathData(2)
    return d ? `<path d="${d}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotation.toFixed(2)})" />` : ''
  })

  return `<g fill="${color}">${paths.join('')}</g>`
}

// Straight text, centred on (x, y). y is the middle of the capital letters.
function straightText(text, { x, y, size, font = boldFont, color, align = 'center' }) {
  const width = font.getAdvanceWidth(text, size)
  const startX = align === 'center' ? x - width / 2 : x
  const capHeight = size * 0.7
  const d = font.getPath(text, startX, y + capHeight / 2, size).toPathData(2)
  return `<path d="${d}" fill="${color}" />`
}

// ---------- The two logo designs ----------

// 1. BADGE: the full logo with "MWECAU" and "ICT CLUB" around the ring.
//    Use it big: hero, about page, documents, social media. Not below ~96px (the ring text gets too small).
function badgeSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.gold400}" /><stop offset="1" stop-color="${colors.gold500}" />
    </linearGradient>
    <radialGradient id="band" cx="0.5" cy="0.35" r="0.7">
      <stop offset="0" stop-color="${colors.navy600}" /><stop offset="1" stop-color="${colors.navy800}" />
    </radialGradient>
    <radialGradient id="core" cx="0.5" cy="0.3" r="0.8">
      <stop offset="0" stop-color="${colors.navy900}" /><stop offset="1" stop-color="${colors.navy950}" />
    </radialGradient>
  </defs>
  <circle cx="256" cy="256" r="254" fill="url(#gold)" />
  <circle cx="256" cy="256" r="240" fill="url(#band)" />
  <circle cx="256" cy="256" r="232" fill="none" stroke="${colors.white}" stroke-opacity="0.18" stroke-width="2" />
  <circle cx="256" cy="256" r="174" fill="url(#gold)" />
  <circle cx="256" cy="256" r="168" fill="url(#core)" />
  ${textOnCircle('MWECAU', { size: 46, radius: 190, letterSpacing: 14, color: colors.white })}
  ${textOnCircle('ICT CLUB', { size: 46, radius: 221, bottom: true, letterSpacing: 12, color: colors.white })}
  ${straightText('EST', { x: 50, y: 256, size: 20, color: colors.gold400 })}
  ${straightText('2023', { x: 462, y: 256, size: 20, color: colors.gold400 })}
  ${placedIcon(1.35, 9)}
</svg>`
}

// 2. MARK: just the icon in a circle. Use it small: navbar, footer, favicon, avatars, notifications.
function markSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.navy800}" /><stop offset="1" stop-color="${colors.navy950}" />
    </linearGradient>
  </defs>
  <circle cx="256" cy="256" r="256" fill="url(#bg)" />
  <circle cx="256" cy="256" r="234" fill="none" stroke="${colors.gold400}" stroke-width="14" />
  ${placedIcon(1.5, 12)}
</svg>`
}

// 3. FAVICON: the browser-tab icon. At 16-48px the full icon turns to mush, so this is only the
//    gold light bulb (the "idea" in the logo), drawn thick, on the navy circle.
function faviconSvg() {
  const line = `fill="none" stroke="${colors.gold400}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <circle cx="256" cy="256" r="256" fill="${colors.navy800}" />
  <g transform="translate(256 262) scale(2.7) translate(-156 -108)" ${line}>
    <path d="M144 150 V140 C144 130 126 122 126 98 A30 30 0 1 1 186 98 C186 122 168 130 168 140 V150 Z" />
    <path d="M148 166 H164" />
  </g>
</svg>`
}

// App icon for phones (square, full colour to the edges: phones round the corners themselves)
function appIconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.navy800}" /><stop offset="1" stop-color="${colors.navy950}" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)" />
  ${placedIcon(1.55, 12)}
</svg>`
}

// Picture shown when the site link is shared on WhatsApp, Facebook, X… (1200 × 630)
function socialImageSvg() {
  const badge = badgeSvg().replace(/<svg[^>]*>/, '').replace('</svg>', '')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="page" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.navy950}" /><stop offset="1" stop-color="${colors.navy800}" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#page)" />
  <g transform="translate(90 85) scale(0.89)">${badge}</g>
  ${straightText('MWECAU', { x: 620, y: 215, size: 88, color: colors.white, align: 'left' })}
  ${straightText('ICT CLUB', { x: 620, y: 320, size: 88, color: colors.gold400, align: 'left' })}
  <rect x="622" y="380" width="80" height="6" rx="3" fill="${colors.gold400}" />
  ${straightText('Inspire, Innovate, Integrate', { x: 620, y: 440, size: 34, font: mediumFont, color: colors.blue100, align: 'left' })}
  ${straightText('mwecauictclub.ac.tz', { x: 620, y: 500, size: 26, font: mediumFont, color: colors.gold400, align: 'left' })}
</svg>`
}

// ---------- Write all the files ----------

fs.mkdirSync(frontendBrand, { recursive: true })

const svgFiles = {
  'logo-badge.svg': badgeSvg(),
  'logo-mark.svg': markSvg(),
  'favicon.svg': faviconSvg(),
}

// [file name, design, width, height]
const pngFiles = [
  ['logo-badge-256.png', badgeSvg(), 256],
  ['logo-badge-512.png', badgeSvg(), 512],
  ['logo-badge-1024.png', badgeSvg(), 1024],
  ['logo-mark-64.png', markSvg(), 64],
  ['logo-mark-128.png', markSvg(), 128],
  ['logo-mark-256.png', markSvg(), 256],
  ['logo-mark-512.png', markSvg(), 512],
  ['favicon-16.png', faviconSvg(), 16],
  ['favicon-32.png', faviconSvg(), 32],
  ['favicon-48.png', faviconSvg(), 48],
  ['apple-touch-icon.png', appIconSvg(), 180],
  ['icon-192.png', appIconSvg(), 192],
  ['icon-512.png', appIconSvg(), 512],
  ['og-image.png', socialImageSvg(), 1200, 630],
]

for (const [name, svg] of Object.entries(svgFiles)) {
  fs.writeFileSync(path.join(frontendBrand, name), svg)
}

for (const [name, svg, width, height = width] of pngFiles) {
  await sharp(Buffer.from(svg), { density: 300 }).resize(width, height).png().toFile(path.join(frontendBrand, name))
}

// Copy everything to Laravel too
fs.cpSync(frontendBrand, path.join(backendPublic, 'brand'), { recursive: true })

// Replace the old logo files that the Laravel pages already use (img/logo.png and img/logo.jpg)
await sharp(Buffer.from(badgeSvg()), { density: 300 }).resize(1024, 1024).png().toFile(path.join(backendPublic, 'img/logo.png'))
await sharp(Buffer.from(badgeSvg()), { density: 300 })
  .resize(1024, 1024)
  .flatten({ background: colors.white })
  .jpeg({ quality: 90 })
  .toFile(path.join(backendPublic, 'img/logo.jpg'))

console.log(`Logos written to ${frontendBrand} and ${path.join(backendPublic, 'brand')}`)
