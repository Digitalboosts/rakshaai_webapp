#!/usr/bin/env node
/**
 * Compress the 4 source images for blog 57 (social-media-account-cloning-india)
 * into web sized JPEGs under 100KB and drop them into public/blog/blog57/.
 *
 * Usage:  node scripts/optimize-blog57-images.mjs [source-folder]
 *
 * Defaults to reading the raw ChatGPT PNG exports already sitting in
 * public/blog/blog57/. All four sources are landscape here, so the mapping is
 * driven by the export timestamp in the filename, with a positional fallback.
 * The final mapping is printed so it can be eyeballed before committing.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog57')
const MAX_BYTES = 100 * 1024

const TARGETS = [
    { key: 'hero', out: 'social-media-account-cloning-india-hero.jpg', width: 1200, keywords: ['02_57_55', 'hero', 'split', 'fake'] },
    { key: 'types', out: '4-account-cloning-types-india.jpg', width: 900, keywords: ['02_58_20', 'type', 'grid', 'four'] },
    { key: 'checklist', out: 'how-to-check-if-account-cloned-india.jpg', width: 900, keywords: ['02_58_29', 'check', 'detect', 'self'] },
    { key: 'report', out: 'how-to-report-cloned-account-india.jpg', width: 900, keywords: ['02_58_38', 'report', 'platform'] },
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

// Keyword pass first, then whatever is left over in export order.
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
