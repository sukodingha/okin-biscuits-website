import { NextRequest, NextResponse } from 'next/server';

import { getDistributorApplications } from '@/lib/store';

function getAuthHeaderToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization');

  if (!authHeader) {
    return null;
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : null;
}

export async function GET(request: NextRequest) {
  const token = getAuthHeaderToken(request);

  if (!token || token !== process.env.ADMIN_API_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const applications = await getDistributorApplications();
    return NextResponse.json(applications);
  } catch (error) {
    console.error('Failed to fetch admin applications:', error);
    return NextResponse.json({ error: 'Unable to load applications.' }, { status: 500 });
  }
}
