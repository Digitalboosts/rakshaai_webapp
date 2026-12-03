import { NextRequest, NextResponse } from 'next/server'
import { getUserPaymentEndpoint, paymentError, readBackendJson } from '@/lib/user-payment'

export async function POST(request: NextRequest) {
    const token = request.cookies.get('user_token')?.value
    if (!token) {
        return NextResponse.json(
            { error: 'Please log in to purchase a verification check.', code: 'AUTH_REQUIRED' },
            { status: 401 },
        )
    }

    const endpoint = getUserPaymentEndpoint('order/create')
    if (!endpoint) {
        return NextResponse.json({ error: 'Backend API not configured.' }, { status: 500 })
    }

    try {
        const body = await request.json().catch(() => ({}))
        const source = typeof body?.notes?.source === 'string' ? body.notes.source : 'web'
        const backendResponse = await fetch(endpoint, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ notes: { source } }),
            cache: 'no-store',
        })
        const data = await readBackendJson(backendResponse) as Record<string, unknown>

        if (!backendResponse.ok) {
            return NextResponse.json(
                {
                    ...data,
                    error: paymentError(data, 'Unable to create a payment order.'),
                    ...(backendResponse.status === 401 || backendResponse.status === 403
                        ? { code: 'AUTH_REQUIRED' }
                        : {}),
                },
                { status: backendResponse.status },
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error('User payment order error:', error)
        return NextResponse.json({ error: 'Unable to contact the payment service.' }, { status: 502 })
    }
}
