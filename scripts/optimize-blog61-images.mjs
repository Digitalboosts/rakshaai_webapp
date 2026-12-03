#!/usr/bin/env node
/**
 * Compress the source images for blog 61 (health-insurance-fraud-india) into web
 * sized JPEGs under 100KB and drop them into public/blog/blog61/.
 *
 * Usage:  node scripts/optimize-blog61-images.mjs [source-folder] [f1 f2 f3 f4]
 *
 * Defaults to reading the raw exports already sitting in public/blog/blog61/. The four
 * sources split cleanly by geometry (two landscape, two portrait), so when no
 * explicit filenames are passed the mapping is inferred from aspect ratio
 * rather than from filename order, which is what blog 60 had to rely on.
 * Pass the four filenames in target order to override the inference.
 */

import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT_DIR = path.resolve('public/blog/blog61')
const MAX_BYTES = 100 * 1024

// Target order: hero, six fraud type grid, policy verification card, escalation flow.
const TARGETS = [
    { out: 'health-insurance-fraud-india-hero.jpg', width: 1200, shape: 'landscape', rank: 0 },
    { out: 'health-insurance-fraud-types-india.jpg', width: 800, shape: 'portrait', rank: 0 },
    { out: 'verify-health-insurance-policy-india.jpg', width: 800, shape: 'portrait', rank: 1 },
    { out: 'health-insurance-claim-rejection-escalation-india.jpg', width: 1000, shape: 'landscape', rank: 1 },
]

const sourceDir = process.argv[2] || OUT_DIR
const explicit = process.argv.slice(3)

const files = (await readdir(sourceDir))
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('.'))
    .filter((f) => !TARGETS.some((t) => t.out === f))
    .sort()

if (files.length !== TARGETS.length) {
    console.error(`Expected ${TARGETS.length} source images in ${sourceDir}, found ${files.length}`)
    process.exit(1)
}

let mapping
if (explicit.length === TARGETS.length) {
    mapping = explicit
} else {
    // Measure everything first, then assign: the widest landscape is the hero,
    // the other landscape is the escalation flow; portraits keep sorted order.
    const measured = []
    for (const file of files) {
        const meta = await sharp(path.join(sourceDir, file)).metadata()
        measured.push({ file, width: meta.width, height: meta.height, ratio: meta.width / meta.height })
    }
    const landscape = measured.filter((m) => m.ratio >= 1).sort((a, b) => a.ratio - b.ratio)
    const portrait = measured.filter((m) => m.ratio < 1)

    if (landscape.length !== 2 || portrait.length !== 2) {
        console.error('Could not infer the mapping by aspect ratio. Expected 2 landscape and 2 portrait sources.')
        console.error(measured.map((m) => `  ${m.file}  ${m.width}x${m.height}  ratio ${m.ratio.toFixed(2)}`).join('\n'))
        console.error('Re-run passing the four filenames in target order: hero, fraud-types grid, verify card, escalation flow.')
        process.exit(1)
    }

    // landscape[0] is the squarer 16:9 hero, landscape[1] the very wide flow diagram.
    mapping = [landscape[0].file, portrait[0].file, portrait[1].file, landscape[1].file]
}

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
