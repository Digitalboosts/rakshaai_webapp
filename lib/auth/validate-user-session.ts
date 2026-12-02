import 'server-only'

import type { NextRequest } from 'next/server'

function profileEndpoint() {
    const versionedBase = process.env.NEXT_PUBLIC_BACKEND_API_URL?.replace(/^['"]|['"]$/g, '').replace(/\/$/, '')
    if (versionedBase) return `${versionedBase}/auth/user/profile/`

    const hostBase = process.env.NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION?.replace(/^['"]|['"]$/g, '').replace(/\/$/, '')
    return hostBase ? `${hostBase}/trustfinder/api/v0/auth/user/profile/` : null
}

export async function hasValidUserSession(request: NextRequest) {
    const token = request.cookies.get('user_token')?.value
    const endpoint = profileEndpoint()
    if (!token || !endpoint) return false

    try {
        const response = await fetch(endpoint, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
            },
            cache: 'no-store',
        })
        return response.ok
    } catch (error) {
        console.error('Unable to validate user session:', error)
        return false
    }
}

/**
 * Reads the `exp` claim of the user's JWT locally (no network call, no
 * signature check). Returns the expiry as epoch milliseconds, or null when the
 * token can't be decoded.
 */
export function getTokenExpiryMs(token: string): number | null {
    try {
        const payloadPart = token.split('.')[1]
        if (!payloadPart) return null
        const payload = JSON.parse(Buffer.from(payloadPart, 'base64url').toString('utf8'))
        return typeof payload?.exp === 'number' ? payload.exp * 1000 : null
    } catch {
        return null
    }
}

/**
 * Cheap, local pre-check of the user's JWT expiry (no network call).
 * Returns 'expired' when the token's `exp` is in the past, 'valid' when it is
 * not, and 'unknown' when the token can't be decoded (callers should then fall
 * back to hasValidUserSession). This does NOT verify the signature — the
 * backend still verifies the token on the request it is forwarded with.
 */
export function getLocalTokenStatus(token: string): 'valid' | 'expired' | 'unknown' {
    const expiresAt = getTokenExpiryMs(token)
    if (expiresAt === null) return 'unknown'
    // 30s skew so a token about to expire isn't treated as valid.
    return expiresAt > Date.now() + 30_000 ? 'valid' : 'expired'
}
