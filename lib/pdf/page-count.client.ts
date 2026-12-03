import { MAX_PDF_PAGES } from './limits'

let workerConfigured = false

/**
 * Counts the pages in a PDF in the browser, so an over length file is caught
 * before it is uploaded instead of after.
 *
 * This is a convenience check, not the enforcement point. The worker is served
 * from our own origin (scripts/copy-pdf-worker.mjs puts it in public/pdf/),
 * because our CSP script-src allows 'self' and a short analytics allowlist
 * only, so a CDN worker is blocked and the count silently fails. Any failure
 * here still returns null, so the upload proceeds and /api/document-analyze
 * makes the authoritative call.
 */
export async function countPdfPagesInBrowser(file: File): Promise<number | null> {
    if (file.type !== 'application/pdf') return null

    try {
        const pdfjs = await import('pdfjs-dist')
        if (!workerConfigured) {
            pdfjs.GlobalWorkerOptions.workerSrc = '/pdf/pdf.worker.min.mjs'
            workerConfigured = true
        }

        const bytes = new Uint8Array(await file.arrayBuffer())
        const doc = await pdfjs.getDocument({ data: bytes, isEvalSupported: false, useSystemFonts: false }).promise
        const pages = doc.numPages
        await doc.destroy()
        return pages
    } catch {
        return null
    }
}

export { MAX_PDF_PAGES }
