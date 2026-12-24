// Shrinks big pictures in an upload folder, IN PLACE: same file name, same format, just smaller.
// Because the names don't change, every page and database row that points at a picture keeps working.
//
//   cd frontend && npm run shrink-uploads -- events
//   cd frontend && npm run shrink-uploads -- profilePictures
//
// The folder name is inside backend/public/images/. Pictures already under 300 KB are skipped.
// Full explanation: docs/changes/010-smaller-event-pictures.md

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const folderName = process.argv[2]
if (!folderName) {
  console.log('Which folder? Example: npm run shrink-uploads -- events')
  process.exit(1)
}

const folder = path.resolve('../backend/public/images', folderName)
const maxWidth = 1600 // big enough for a full-width event page, much smaller than a phone photo
const maxHeight = 1600
const skipBelow = 300 * 1024 // 300 KB

for (const name of fs.readdirSync(folder)) {
  const file = path.join(folder, name)
  const extension = path.extname(name).toLowerCase()
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(extension) || !fs.statSync(file).isFile()) {
    continue
  }

  const before = fs.statSync(file).size
  if (before < skipBelow) {
    console.log(`${name}: ${Math.round(before / 1024)} KB, already small, skipped`)
    continue
  }

  // Resize to fit inside 1600 × 1600 (keeping its shape, never enlarging), then save in the same format
  let picture = sharp(file).rotate().resize(maxWidth, maxHeight, { fit: 'inside', withoutEnlargement: true })
  if (extension === '.png') picture = picture.png({ compressionLevel: 9, palette: true, quality: 85 })
  if (extension === '.webp') picture = picture.webp({ quality: 78 })
  if (extension === '.jpg' || extension === '.jpeg') picture = picture.jpeg({ quality: 78, mozjpeg: true })

  const smaller = await picture.toBuffer()
  if (smaller.length >= before) {
    console.log(`${name}: ${Math.round(before / 1024)} KB, could not be made smaller, kept`)
    continue
  }

  fs.writeFileSync(file, smaller)
  console.log(`${name}: ${Math.round(before / 1024)} KB → ${Math.round(smaller.length / 1024)} KB`)
}
