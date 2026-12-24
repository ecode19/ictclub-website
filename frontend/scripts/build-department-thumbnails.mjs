// Draws the default picture for each department (small SVG files, a few KB each, instead of big photos).
//
//   cd frontend && npm run department-thumbnails
//
// Writes to backend/public/images/departments/defaults/. The database seeder points each department at
// its picture. Admins can replace any of them with their own upload from the admin panel.
// Full explanation: docs/changes/008-departments-from-database.md

import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Code2, ShieldCheck, Network, Palette } from 'lucide-react'

const colors = {
  navy950: '#03153a',
  navy800: '#033392',
  navy500: '#4a649b',
  gold400: '#f8d408',
  white: '#ffffff',
}

const width = 1200
const height = 750
const outputFolder = path.resolve('../backend/public/images/departments/defaults')

// A Lucide icon as SVG code, placed with its centre at (x, y)
function lucideIcon(Icon, { x, y, size, color, strokeWidth = 1.6 }) {
  const svg = renderToStaticMarkup(createElement(Icon, { size, color, strokeWidth }))
  return `<g transform="translate(${x - size / 2} ${y - size / 2})">${svg}</g>`
}

// A simple "random" number generator that gives the same numbers every run (so files don't change for no reason)
function seededRandom(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

// ---------- One background motif per department (drawn on the right-hand side) ----------

function programmingMotif() {
  // Lines of "code", like a code editor
  const random = seededRandom(7)
  let lines = ''
  for (let row = 0; row < 11; row++) {
    const indent = [0, 40, 80, 40, 80, 120, 80, 40, 0, 40, 0][row]
    const length = 120 + Math.round(random() * 260)
    const color = row % 4 === 0 ? colors.gold400 : colors.white
    const opacity = row % 4 === 0 ? 0.55 : 0.16
    lines += `<rect x="${640 + indent}" y="${130 + row * 46}" width="${length}" height="16" rx="8" fill="${color}" opacity="${opacity}" />`
  }
  return lines
}

function cyberMotif() {
  // Rings around a shield, plus a scatter of binary digits
  const random = seededRandom(3)
  let rings = ''
  for (let i = 1; i <= 4; i++) {
    rings += `<circle cx="880" cy="375" r="${70 + i * 55}" fill="none" stroke="${colors.white}" stroke-opacity="${0.22 - i * 0.04}" stroke-width="2" ${i % 2 ? 'stroke-dasharray="6 10"' : ''} />`
  }
  let digits = ''
  for (let i = 0; i < 40; i++) {
    const x = 600 + Math.round(random() * 560)
    const y = 60 + Math.round(random() * 640)
    digits += `<text x="${x}" y="${y}" font-family="monospace" font-size="22" fill="${colors.white}" opacity="0.12">${random() > 0.5 ? '1' : '0'}</text>`
  }
  return digits + rings
}

function networkingMotif() {
  // Dots joined by lines, like a network map
  const nodes = [
    [700, 170], [880, 120], [1060, 210], [760, 360], [960, 330], [1110, 420],
    [680, 560], [880, 520], [1040, 610], [820, 680],
  ]
  const links = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [7, 9]]
  let svg = links
    .map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${colors.white}" stroke-opacity="0.2" stroke-width="2" />`)
    .join('')
  svg += nodes
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 12 : 7}" fill="${i % 3 === 0 ? colors.gold400 : colors.white}" opacity="${i % 3 === 0 ? 0.7 : 0.35}" />`)
    .join('')
  return svg
}

function graphicsMotif() {
  // Overlapping colour circles and a design curve with its handles
  return `
    <circle cx="820" cy="300" r="150" fill="${colors.gold400}" opacity="0.18" />
    <circle cx="960" cy="380" r="150" fill="${colors.navy500}" opacity="0.35" />
    <circle cx="860" cy="470" r="150" fill="${colors.white}" opacity="0.08" />
    <path d="M640 640 C 780 420, 980 700, 1140 520" fill="none" stroke="${colors.gold400}" stroke-width="5" opacity="0.8" />
    <line x1="640" y1="640" x2="780" y2="420" stroke="${colors.white}" stroke-opacity="0.4" stroke-width="2" />
    <line x1="1140" y1="520" x2="980" y2="700" stroke="${colors.white}" stroke-opacity="0.4" stroke-width="2" />
    <rect x="630" y="630" width="20" height="20" fill="${colors.white}" />
    <rect x="1130" y="510" width="20" height="20" fill="${colors.white}" />
    <circle cx="780" cy="420" r="9" fill="${colors.gold400}" />
    <circle cx="980" cy="700" r="9" fill="${colors.gold400}" />`
}

// ---------- The departments ----------
// "file" is the name the seeder uses: backend/database/seeders/DepartmentSeeder.php

const departments = [
  { file: 'programming.svg', icon: Code2, motif: programmingMotif, glow: colors.gold400 },
  { file: 'cyber-security.svg', icon: ShieldCheck, motif: cyberMotif, glow: '#22d3ee' },
  { file: 'networking.svg', icon: Network, motif: networkingMotif, glow: '#60a5fa' },
  { file: 'graphics-designing.svg', icon: Palette, motif: graphicsMotif, glow: '#f472b6' },
]

function thumbnailSvg({ icon, motif, glow }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.navy950}" /><stop offset="0.6" stop-color="${colors.navy800}" /><stop offset="1" stop-color="${colors.navy500}" />
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${glow}" stop-opacity="0.45" /><stop offset="1" stop-color="${glow}" stop-opacity="0" />
    </radialGradient>
    <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="${colors.white}" opacity="0.08" />
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)" />
  <rect width="${width}" height="${height}" fill="url(#dots)" />
  ${motif()}
  <!-- Big icon in a glowing glass circle, on the left -->
  <circle cx="330" cy="375" r="260" fill="url(#glow)" />
  <circle cx="330" cy="375" r="150" fill="${colors.white}" fill-opacity="0.06" stroke="${colors.white}" stroke-opacity="0.18" stroke-width="2" />
  <circle cx="330" cy="375" r="118" fill="none" stroke="${colors.gold400}" stroke-opacity="0.6" stroke-width="3" stroke-dasharray="4 12" />
  ${lucideIcon(icon, { x: 330, y: 375, size: 150, color: colors.gold400 })}
</svg>`
}

fs.mkdirSync(outputFolder, { recursive: true })

for (const department of departments) {
  const svg = thumbnailSvg(department)
  fs.writeFileSync(path.join(outputFolder, department.file), svg)
  console.log(`${department.file}: ${(Buffer.byteLength(svg) / 1024).toFixed(1)} KB`)
}
