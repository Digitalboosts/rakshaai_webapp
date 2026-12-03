#!/usr/bin/env node
/**
 * Compress the source images for blog 59 (transnational-cyber-fraud-india)
 * into web sized JPEGs under 100KB and drop them into public/blog/blog59/.
 *
 * Usage:  node scripts/optimize-blog59-images.mjs [source-folder]
 *
 * Defaults to reading the raw exports already sitting in public/blog/blog59/.
 * The three sources have distinct aspect ratios here, so the mapping is driven
 * by ratio rather than by filename, since the raw exports all share the same
 * "ChatGPT Image ..." prefix. The final mapping is printed so it can be
 * eyeballed before committing.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog59')
const MAX_BYTES = 100 * 1024

const TARGETS = [
    { key: 'hero', out: 'transnational-cyber-fraud-india-hero.jpg', width: 1200, ratio: 1.78 },
    { key: 'scripts', out: 'recognize-scam-compound-scripts-india.jpg', width: 800, ratio: 0.67 },
    { key: 'emergency', out: 'scam-compound-recruitment-emergency-steps-india.jpg', width: 900, ratio: 1.5 },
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

// Measure every source once, then hand each target the closest unused ratio.
const measured = []
for (const file of files) {
    const meta = await sharp(path.join(sourceDir, file)).metadata()
    measured.push({ file, ratio: meta.width / meta.height, width: meta.width, height: meta.height })
}

const assigned = new Map()
const taken = new Set()
for (const target of TARGETS) {
    const best = measured
        .filter((m) => !taken.has(m.file))
        .sort((a, b) => Math.abs(a.ratio - target.ratio) - Math.abs(b.ratio - target.ratio))[0]
    if (best) { assigned.set(target.key, best); taken.add(best.file) }
}

await mkdir(OUT_DIR, { recursive: true })

for (const target of TARGETS) {
    const src = assigned.get(target.key)
    if (!src) { console.warn(`skip  ${target.out}  (no source image matched)`); continue }

    const srcPath = path.join(sourceDir, src.file)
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
    console.log(`${flag}  ${src.file} (${src.width}x${src.height})  ->  ${target.out}  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB  (q${written.quality}, w${target.width})`)
}

console.log(`\nWritten to ${OUT_DIR}`)
