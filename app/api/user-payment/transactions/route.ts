import { NextRequest, NextResponse } from 'next/server'
import { getUserPaymentEndpoint, paymentError, readBackendJson } from '@/lib/user-payment'

function positiveInteger(value: string | null, fallback: number, maximum?: number) {
    const parsed = Number(value)
    if (!Number.isInteger(parsed) || parsed < 1) return fallback
    return maximum ? Math.min(parsed, maximum) : parsed
}

export async function GET(request: NextRequest) {
    const token = request.cookies.get('user_token')?.value
    if (!token) {
        return NextResponse.json(
            { error: 'Please log in to view your payments.', code: 'AUTH_REQUIRED' },
            { status: 401 },
        )
    }

    const endpoint = getUserPaymentEndpoint('transactions')
    if (!endpoint) {
        return NextResponse.json({ error: 'Backend API not configured.' }, { status: 500 })
    }

    const apiUrl = new URL(endpoint)
    apiUrl.searchParams.set('page', String(positiveInteger(request.nextUrl.searchParams.get('page'), 1)))
    apiUrl.searchParams.set('page_size', String(positiveInteger(request.nextUrl.searchParams.get('page_size'), 20, 100)))

    try {
        const backendResponse = await fetch(apiUrl, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
            cache: 'no-store',
        })
        const data = await readBackendJson(backendResponse) as Record<string, unknown>

        if (!backendResponse.ok) {
            return NextResponse.json(
                {
                    ...data,
                    error: paymentError(data, 'Unable to load your payment transactions.'),
                    ...(backendResponse.status === 401 || backendResponse.status === 403
                        ? { code: 'AUTH_REQUIRED' }
                        : {}),
                },
                { status: backendResponse.status },
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error('User payment transactions error:', error)
        return NextResponse.json({ error: 'Unable to contact the payment service.' }, { status: 502 })
    }
}
