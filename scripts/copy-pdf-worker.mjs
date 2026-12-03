#!/usr/bin/env node
/**
 * Copies the pdfjs worker out of node_modules into public/pdf/ so the browser
 * can load it from our own origin.
 *
 * The CDN copy is blocked by our Content Security Policy, whose script-src
 * only allows 'self' plus a short analytics and payments allowlist. Serving
 * the worker locally keeps the CSP untouched and removes a third party
 * dependency from a security check.
 *
 * Re-run this after bumping pdfjs-dist so the worker matches the library
 * version, since pdfjs refuses to run a mismatched worker.
 */

import { copyFile, mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const OUT_DIR = path.resolve('public/pdf')
const WORKER = 'pdf.worker.min.mjs'

const pkg = JSON.parse(await readFile(path.resolve('node_modules/pdfjs-dist/package.json'), 'utf8'))
const src = path.resolve('node_modules/pdfjs-dist/build', WORKER)

await mkdir(OUT_DIR, { recursive: true })
await copyFile(src, path.join(OUT_DIR, WORKER))

console.log(`Copied pdfjs ${pkg.version} worker to public/pdf/${WORKER}`)
