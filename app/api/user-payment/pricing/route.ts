import { NextRequest, NextResponse } from 'next/server'
import { getUserPaymentEndpoint, paymentError, readBackendJson } from '@/lib/user-payment'

export async function GET(request: NextRequest) {
    const token = request.cookies.get('user_token')?.value
    if (!token) {
        return NextResponse.json(
            { error: 'Please log in to view verification pricing.', code: 'AUTH_REQUIRED' },
            { status: 401 },
        )
    }

    const endpoint = getUserPaymentEndpoint('pricing')
    if (!endpoint) {
        return NextResponse.json({ error: 'Backend API not configured.' }, { status: 500 })
    }

    try {
        const backendResponse = await fetch(endpoint, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
            cache: 'no-store',
        })
        const data = await readBackendJson(backendResponse) as Record<string, unknown>

        if (!backendResponse.ok) {
            return NextResponse.json(
                {
                    ...data,
                    error: paymentError(data, 'Unable to load verification pricing.'),
                    ...(backendResponse.status === 401 || backendResponse.status === 403
                        ? { code: 'AUTH_REQUIRED' }
                        : {}),
                },
                { status: backendResponse.status },
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error('User payment pricing error:', error)
        return NextResponse.json({ error: 'Unable to contact the payment service.' }, { status: 502 })
    }
}
