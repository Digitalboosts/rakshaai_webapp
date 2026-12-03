#!/usr/bin/env node
/**
 * Compress the 4 source images for blog 55 (public-wifi-safety-india) into web
 * sized JPEGs under 100KB and drop them into public/blog/blog55/.
 *
 * Usage:  node scripts/optimize-blog55-images.mjs [source-folder]
 *
 * Defaults to reading the raw ChatGPT PNG exports already sitting in
 * public/blog/blog55/. Sources are matched by timestamp in the filename, then
 * by aspect ratio, so the portrait rules card never lands in a landscape slot.
 * The final mapping is printed so it can be eyeballed before committing.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog55')
const MAX_BYTES = 100 * 1024

const TARGETS = [
    { key: 'hero', out: 'public-wifi-safety-india-hero.jpg', width: 1200, orientation: 'landscape', keywords: ['01_59_13', 'hero', 'airport', 'cafe'] },
    { key: 'attacks', out: '4-public-wifi-attack-types-india.jpg', width: 900, orientation: 'landscape', keywords: ['01_59_39', 'attack', 'evil', 'twin', 'grid'] },
    { key: 'rules', out: '7-public-wifi-safety-rules-india.jpg', width: 800, orientation: 'portrait', keywords: ['01_59_48', 'rule', '7', 'seven'] },
    { key: 'vpn', out: 'how-vpn-works-public-wifi-india.jpg', width: 900, orientation: 'landscape', keywords: ['01_59_57', 'vpn', 'tunnel', 'explainer'] },
]

const sourceDir = process.argv[2] || OUT_DIR

const files = (await readdir(sourceDir))
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('.'))
    // Ignore anything we have already written into the output folder.
    .filter((f) => !TARGETS.some((t) => t.out === f))
    .sort()

if (files.length === 0) {
    console.error(`No source images found in ${sourceDir}`)
    process.exit(1)
}

// Read dimensions once so the orientation fallback has something to work with.
const meta = new Map()
for (const f of files) {
    const { width, height } = await sharp(path.join(sourceDir, f)).metadata()
    meta.set(f, { width, height, orientation: height > width ? 'portrait' : 'landscape' })
}

// Keyword pass first, then orientation match, then whatever is left over.
const assigned = new Map()
const taken = new Set()
for (const target of TARGETS) {
    const hit = files.find((f) => !taken.has(f) && target.keywords.some((k) => f.toLowerCase().includes(k)))
    if (hit) { assigned.set(target.key, hit); taken.add(hit) }
}
for (const target of TARGETS) {
    if (assigned.has(target.key)) continue
    const hit = files.find((f) => !taken.has(f) && meta.get(f).orientation === target.orientation)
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
