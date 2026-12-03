import 'server-only'

export function getUserPaymentEndpoint(path: string) {
    const versionedBase = process.env.NEXT_PUBLIC_BACKEND_API_URL
        ?.replace(/^['"]+|['"]+$/g, '')
        .replace(/\/$/, '')

    if (versionedBase) return `${versionedBase}/user/payment/${path}/`

    const hostBase = process.env.NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION
        ?.replace(/^['"]+|['"]+$/g, '')
        .replace(/\/$/, '')

    return hostBase
        ? `${hostBase}/trustfinder/api/v0/user/payment/${path}/`
        : null
}

export async function readBackendJson(response: Response) {
    const text = await response.text()
    if (!text) return {}

    try {
        return JSON.parse(text)
    } catch {
        return { error: text }
    }
}

export function paymentError(data: Record<string, unknown>, fallback: string) {
    const detail = data.detail
    const message = data.message
    const error = data.error

    if (typeof detail === 'string') return detail
    if (typeof message === 'string') return message
    if (typeof error === 'string') return error
    return fallback
}
