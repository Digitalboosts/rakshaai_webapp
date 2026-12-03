import { NextRequest, NextResponse } from 'next/server';

// Filters supported by dashboard/promotional-messages/ — forwarded straight through.
const FORWARDED_PARAMS = [
  'status',
  'platform',
  'sender_phone_number',
  'search',
  'start_date',
  'end_date',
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

    const base = `${backendBase.replace(/\/$/, '')}/trustfinder/api/v0/dashboard/promotional-messages/`;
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
        { error: data?.detail || data?.message || data?.error || 'Failed to fetch promotional messages' },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error('promotional-messages GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
