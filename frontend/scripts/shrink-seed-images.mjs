// Makes small copies of the pictures the database seeders use (WEBP, at most 1200 × 750).
//
//   cd frontend && npm run shrink-seed-images
//
// Reads the original photos from backend/public/img/ and writes the small ones to
// backend/database/seeders/images/projects/. Run it again if you add a picture to the list below.
// Full explanation: docs/changes/009-smaller-project-pictures.md

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const sourceFolder = path.resolve('../backend/public/img')
const outputFolder = path.resolve('../backend/database/seeders/images/projects')

// Original photo → name of the small copy
const pictures = {
  'pro.jpg': 'web-development.webp',
  'robotics.jpg': 'robotics.webp',
  'cybersec_640.jpg': 'home-appliance.webp',
  'web.png': 'club-website.webp',
  'net.jpg': 'member-portal.webp',
}

fs.mkdirSync(outputFolder, { recursive: true })

for (const [source, output] of Object.entries(pictures)) {
  const before = fs.statSync(path.join(sourceFolder, source)).size
  await sharp(path.join(sourceFolder, source))
    .resize(1200, 750, { fit: 'inside', withoutEnlargement: true }) // never bigger than 1200 × 750, keep the shape
    .webp({ quality: 78 })
    .toFile(path.join(outputFolder, output))
  const after = fs.statSync(path.join(outputFolder, output)).size
  console.log(`${source} (${Math.round(before / 1024)} KB) → ${output} (${Math.round(after / 1024)} KB)`)
}
