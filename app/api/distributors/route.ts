import { NextResponse } from 'next/server';

import { addDistributorApplication } from '@/lib/store';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const businessName = typeof body?.businessName === 'string' ? body.businessName.trim() : '';
    const contactName = typeof body?.contactName === 'string' ? body.contactName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const businessType = typeof body?.businessType === 'string' ? body.businessType.trim() : '';
    const region = typeof body?.region === 'string' ? body.region.trim() : '';
    const goals = typeof body?.goals === 'string' ? body.goals.trim() : '';

    if (!businessName || !contactName || !email || !phone || !goals) {
      return NextResponse.json(
        { error: 'Business name, contact details, phone, and goals are required.' },
        { status: 400 },
      );
    }

    const savedApplication = await addDistributorApplication({
      businessName,
      contactName,
      email,
      phone,
      businessType,
      region,
      goals,
    });

    return NextResponse.json(
      {
        message: 'Distributor application submitted successfully.',
        item: savedApplication,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Distributor submission failed:', error);
    return NextResponse.json(
      { error: 'Something went wrong while saving your application.' },
      { status: 500 },
    );
  }
}
