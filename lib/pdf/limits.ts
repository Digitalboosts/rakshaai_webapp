/**
 * Shared limits for document upload, used by the browser pre-check and by the
 * /api/document-analyze route. The backend vision service rejects PDFs over
 * MAX_PDF_PAGES, so both layers enforce the same number and the same wording.
 */

export const MAX_PDF_PAGES = 10

export const DOCUMENT_MAX_FILE_SIZE = 15 * 1024 * 1024 // 15MB

export const DOCUMENT_ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

export function pdfPageLimitMessage(pages: number): string {
    return `This PDF has ${pages} ${pages === 1 ? 'page' : 'pages'}. Please upload a PDF with ${MAX_PDF_PAGES} pages or fewer.`
}

export const PDF_UNREADABLE_MESSAGE = 'This PDF could not be read. It may be password protected or damaged.'
