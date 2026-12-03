import { NextRequest, NextResponse } from 'next/server';

// Filters supported by dashboard/user/transactions/ — forwarded straight through.
// `status` is repeatable / comma separated upstream, so it is handled separately below.
const FORWARDED_PARAMS = [
  'user_id',
  'email',
  'phone',
  'name',
  'payment_id',
  'invoice_number',
  'method',
  'is_used',
  'invoice_email_sent',
  'search',
  'start_date',
  'end_date',
  'date_field',
  'page',
  'page_size',
];

export async function GET(req: NextRequest) {
  try {
    const backendBase = process.env.NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION;

    // Token is forwarded from the client (admin session token)
    const authHeader = req.headers.get('authorization');
    if (!backendBase || !authHeader) {
      return NextResponse.json({ error: 'Unauthorized or server misconfiguration' }, { status: 401 });
    }
    const dashboardToken = authHeader.replace(/^Bearer\s+/i, '');

    const query = new URLSearchParams();
    for (const key of FORWARDED_PARAMS) {
      const value = req.nextUrl.searchParams.get(key);
      if (value) query.append(key, value);
    }

    // Status is repeatable upstream. Preserve every value the client sent rather
    // than collapsing to the first one, so a multi-select filter keeps working.
    for (const value of req.nextUrl.searchParams.getAll('status')) {
      if (value) query.append('status', value);
    }

    const base = `${backendBase.replace(/\/$/, '')}/trustfinder/api/v0/dashboard/user/transactions/`;
    const url = query.toString() ? `${base}?${query.toString()}` : base;

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashboardToken}`,
      },
      cache: 'no-store',
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.detail || data?.message || data?.error || 'Failed to fetch transactions' },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error('transactions GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
