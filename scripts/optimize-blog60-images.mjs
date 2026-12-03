#!/usr/bin/env node
/**
 * Compress the source images for blog 60 (festive-season-scam-india) into web
 * sized JPEGs under 100KB and drop them into public/blog/blog60/.
 *
 * Usage:  node scripts/optimize-blog60-images.mjs [source-folder]
 *
 * Defaults to reading the raw exports already sitting in public/blog/blog60/.
 * Unlike blog 59, two of the four sources share the same 16:9 ratio, so the
 * mapping is pinned to the source filenames (which sort chronologically in the
 * order the images were generated) rather than being inferred from geometry.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog60')
const MAX_BYTES = 100 * 1024

// Ordered to match the sorted source list: hero, scam type grid, rules card, comparison.
const TARGETS = [
    { out: 'festive-season-scam-india-hero.jpg', width: 1200 },
    { out: 'festive-season-scam-types-india.jpg', width: 900 },
    { out: 'safe-festive-shopping-rules-india.jpg', width: 800 },
    { out: 'real-vs-fake-festive-sale-india.jpg', width: 900 },
]

const sourceDir = process.argv[2] || OUT_DIR

const files = (await readdir(sourceDir))
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('.'))
    .filter((f) => !TARGETS.some((t) => t.out === f))
    .sort()

if (files.length !== TARGETS.length) {
    console.error(`Expected ${TARGETS.length} source images in ${sourceDir}, found ${files.length}`)
    process.exit(1)
}

await mkdir(OUT_DIR, { recursive: true })

for (const [i, target] of TARGETS.entries()) {
    const file = files[i]
    const srcPath = path.join(sourceDir, file)
    const outPath = path.join(OUT_DIR, target.out)
    const meta = await sharp(srcPath).metadata()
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
    console.log(`${flag}  ${file} (${meta.width}x${meta.height})  ->  ${target.out}  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB  (q${written.quality}, w${target.width})`)
}

console.log(`\nWritten to ${OUT_DIR}`)
