#!/usr/bin/env node
/**
 * Compress the 4 source images for blog 54 (ai-scam-india) into web sized
 * JPEGs under 100KB and drop them into public/blog/blog54/.
 *
 * Usage:  node scripts/optimize-blog54-images.mjs <source-folder>
 *
 * Source files are matched by keyword in the filename. Anything unmatched is
 * assigned in alphabetical order to whichever slots are still empty, and the
 * final mapping is printed so it can be eyeballed before committing.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog54')
const MAX_BYTES = 100 * 1024

const TARGETS = [
    { key: 'hero', out: 'ai-scam-india-hero.jpg', width: 1200, keywords: ['11_14_54', 'hero', 'brain', 'split', 'call', 'man'] },
    { key: 'types', out: '6-ai-scam-types-india.jpg', width: 900, keywords: ['11_15_20', 'engine', 'hex', 'type', 'six'] },
    { key: 'detect', out: 'how-to-detect-ai-fraud-india.jpg', width: 900, keywords: ['11_15_28', 'detect', 'method', 'shield', 'check'] },
    { key: 'laws', out: 'india-ai-fraud-laws-2026.jpg', width: 900, keywords: ['11_15_34', 'law', 'legal', 'rule', 'dpdp', '66d'] },
]

const sourceDir = process.argv[2]
if (!sourceDir) {
    console.error('Usage: node scripts/optimize-blog54-images.mjs <source-folder>')
    process.exit(1)
}

const files = (await readdir(sourceDir))
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('.'))
    .sort()

if (files.length === 0) {
    console.error(`No images found in ${sourceDir}`)
    process.exit(1)
}

// Keyword pass, then fill the gaps in alphabetical order.
const assigned = new Map()
const taken = new Set()
for (const target of TARGETS) {
    const hit = files.find((f) => !taken.has(f) && target.keywords.some((k) => f.toLowerCase().includes(k)))
    if (hit) { assigned.set(target.key, hit); taken.add(hit) }
}
const leftovers = files.filter((f) => !taken.has(f))
for (const target of TARGETS) {
    if (!assigned.has(target.key) && leftovers.length) assigned.set(target.key, leftovers.shift())
}

await mkdir(OUT_DIR, { recursive: true })

for (const target of TARGETS) {
    const src = assigned.get(target.key)
    if (!src) { console.warn(`skip  ${target.out}  (no source image matched)`); continue }

    const srcPath = path.join(sourceDir, src)
    const outPath = path.join(OUT_DIR, target.out)
    const before = (await stat(srcPath)).size

    // Step quality down until the file fits comfortably under 100KB.
    let written = null
    for (const quality of [82, 76, 70, 64, 58, 52, 46, 40]) {
        const buf = await sharp(srcPath)
            .resize({ width: target.width, withoutEnlargement: true })
            .jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:2:0' })
            .toBuffer()
        written = { buf, quality }
        if (buf.length <= MAX_BYTES) break
    }

    await writeFile(outPath, written.buf)
    const after = written.buf.length
    const flag = after <= MAX_BYTES ? 'ok ' : 'BIG'
    console.log(`${flag}  ${src}  ->  ${target.out}  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB  (q${written.quality}, w${target.width})`)
}

console.log(`\nWritten to ${OUT_DIR}`)
