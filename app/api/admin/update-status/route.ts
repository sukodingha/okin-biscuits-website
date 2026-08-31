import { NextRequest, NextResponse } from 'next/server';

import { updateDistributorApplicationStatus } from '@/lib/store';

function getAuthHeaderToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization');

  if (!authHeader) {
    return null;
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : null;
}

export async function POST(request: NextRequest) {
  const token = getAuthHeaderToken(request);

  if (!token || token !== process.env.ADMIN_API_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const applicationId = typeof body?.applicationId === 'string' ? body.applicationId.trim() : '';
    const status = body?.status === 'approved' || body?.status === 'rejected' ? body.status : 'pending';

    if (!applicationId) {
      return NextResponse.json({ error: 'Application id is required.' }, { status: 400 });
    }

    await updateDistributorApplicationStatus(applicationId, status);

    return NextResponse.json({ ok: true, status });
  } catch (error) {
    console.error('Failed to update application status:', error);
    return NextResponse.json({ error: 'Unable to update application status.' }, { status: 500 });
  }
}
