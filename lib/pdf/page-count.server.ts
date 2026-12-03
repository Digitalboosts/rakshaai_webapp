import 'server-only'
import { MAX_PDF_PAGES } from './limits'

export type PdfPageCount =
    /** The document parsed and this is its page count. */
    | { status: 'ok'; pages: number }
    /** pdfjs loaded but could not open the file: encrypted, truncated or damaged. */
    | { status: 'unreadable' }
    /** The counter itself could not run. Our problem, not the file's, so never block on it. */
    | { status: 'unavailable' }

/**
 * Counts the pages in a PDF on the server.
 *
 * A plain text scan for `/Type /Page` does not work here: modern PDFs put the
 * page tree inside compressed object streams, so the markers never appear in
 * the raw bytes. pdfjs parses the cross reference table properly and reads the
 * count off the catalog, which costs a few hundred milliseconds at most.
 *
 * Loading the parser and parsing the document are deliberately separated. If
 * they shared one catch, a module resolution failure would be indistinguishable
 * from a corrupt file, and every upload would be rejected with a message
 * blaming the user's PDF for a fault on our side.
 */
export async function countPdfPages(bytes: ArrayBuffer): Promise<PdfPageCount> {
    let pdfjs: typeof import('pdfjs-dist/legacy/build/pdf.mjs')
    try {
        pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs')
    } catch (error) {
        console.error('PDF page counter unavailable, skipping the page limit check:', error)
        return { status: 'unavailable' }
    }

    try {
        const doc = await pdfjs.getDocument({
            data: new Uint8Array(bytes),
            // Counting pages never runs page content, so keep the parser locked down.
            isEvalSupported: false,
            useSystemFonts: false,
        }).promise
        const pages = doc.numPages
        await doc.destroy()
        return { status: 'ok', pages }
    } catch (error) {
        // Logged rather than swallowed: a parser or runtime fault here reaches
        // the user as "this PDF could not be read", which blames their file for
        // our problem. The log line is the only way to tell the two apart.
        console.error('PDF page count failed, treating the document as unreadable:', error)
        return { status: 'unreadable' }
    }
}

export { MAX_PDF_PAGES }
