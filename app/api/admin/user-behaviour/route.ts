import { NextRequest, NextResponse } from 'next/server';
const BACKEND_API_URL = process.env.NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION || 'http://20.163.239.30:9090';

export async function GET(req: NextRequest) {
  try {
    const backendBase = process.env.NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION;

    const authHeader = req.headers.get('authorization');
    if (!backendBase || !authHeader) {
      return NextResponse.json({ error: 'Unauthorized or server misconfiguration' }, { status: 401 });
    }
    const dashboardToken = authHeader.replace(/^Bearer\s+/i, '');

    const url = `${BACKEND_API_URL}trustfinder/api/v0/auth/behavior/dashboard/`;
    console.log("url:", url)
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashboardToken}`,
      },
      cache: 'no-store',
    });
    console.log("res:", res)
    const data = await res.json();


    if (!res.ok) {
      return NextResponse.json(
        { error: data?.detail || data?.message || data?.error || 'Failed to fetch behavior profiles' },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error('user-behaviour GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
