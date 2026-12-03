#!/usr/bin/env node
/**
 * Compress the source images for blog 62 (electricity-bill-scam-india) into web
 * sized JPEGs under 100KB and drop them into public/blog/blog62/.
 *
 * Usage:  node scripts/optimize-blog62-images.mjs [source-folder] [f1 f2 f3 f4]
 *
 * All four sources for this article are the same 16:9 geometry, so aspect ratio
 * cannot separate them the way it did for blog 61. They are instead mapped by
 * sorted filename order, which matches the order they were exported in:
 * hero, three variant cards, official portal card, one rule statement card.
 * Pass the four filenames in target order to override.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog62')
const MAX_BYTES = 100 * 1024

// Target order: hero, three scam variants, official board portals, the one rule card.
const TARGETS = [
    { out: 'electricity-bill-scam-india-hero.jpg', width: 1200 },
    { out: 'electricity-bill-scam-types-india.jpg', width: 1000 },
    { out: 'official-electricity-board-portals-india.jpg', width: 1000 },
    { out: 'electricity-bill-scam-one-rule-india.jpg', width: 1000 },
]

const sourceDir = process.argv[2] || OUT_DIR
const explicit = process.argv.slice(3)

const files = (await readdir(sourceDir))
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('.'))
    .filter((f) => !TARGETS.some((t) => t.out === f))
    .sort()

if (files.length !== TARGETS.length) {
    console.error(`Expected ${TARGETS.length} source images in ${sourceDir}, found ${files.length}`)
    console.error(files.map((f) => `  ${f}`).join('\n'))
    process.exit(1)
}

const mapping = explicit.length === TARGETS.length ? explicit : files

await mkdir(OUT_DIR, { recursive: true })

for (const [i, target] of TARGETS.entries()) {
    const file = mapping[i]
    const srcPath = path.join(sourceDir, file)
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
    const out = await sharp(written.buf).metadata()
    const after = written.buf.length
    const flag = after <= MAX_BYTES ? 'ok ' : 'BIG'
    console.log(`${flag}  ${file}  ->  ${target.out}  ${out.width}x${out.height}  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB  (q${written.quality})`)
}

console.log(`\nWritten to ${OUT_DIR}`)
