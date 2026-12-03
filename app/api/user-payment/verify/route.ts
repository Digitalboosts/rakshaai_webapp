import { NextRequest, NextResponse } from 'next/server'
import { getUserPaymentEndpoint, paymentError, readBackendJson } from '@/lib/user-payment'

const REQUIRED_FIELDS = [
    'razorpay_order_id',
    'razorpay_payment_id',
    'razorpay_signature',
] as const

export async function POST(request: NextRequest) {
    const token = request.cookies.get('user_token')?.value
    if (!token) {
        return NextResponse.json(
            { error: 'Please log in to verify this payment.', code: 'AUTH_REQUIRED' },
            { status: 401 },
        )
    }

    const endpoint = getUserPaymentEndpoint('verify')
    if (!endpoint) {
        return NextResponse.json({ error: 'Backend API not configured.' }, { status: 500 })
    }

    try {
        const body = await request.json().catch(() => ({})) as Record<string, unknown>
        const missingField = REQUIRED_FIELDS.find((field) => typeof body[field] !== 'string' || !body[field])
        if (missingField) {
            return NextResponse.json({ error: `${missingField} is required.` }, { status: 400 })
        }

        const payload = Object.fromEntries(REQUIRED_FIELDS.map((field) => [field, body[field]]))
        const backendResponse = await fetch(endpoint, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            cache: 'no-store',
        })
        const data = await readBackendJson(backendResponse) as Record<string, unknown>

        if (!backendResponse.ok || data.success === false) {
            return NextResponse.json(
                {
                    ...data,
                    error: paymentError(data, 'Payment verification failed.'),
                    ...(backendResponse.status === 401 || backendResponse.status === 403
                        ? { code: 'AUTH_REQUIRED' }
                        : {}),
                },
                { status: backendResponse.ok ? 400 : backendResponse.status },
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error('User payment verification error:', error)
        return NextResponse.json({ error: 'Unable to contact the payment service.' }, { status: 502 })
    }
}
