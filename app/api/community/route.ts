import { NextResponse } from 'next/server';

import { addCommunityMemory, getCommunityMemories } from '@/lib/store';

export async function GET() {
  const memories = await getCommunityMemories();
  return NextResponse.json(memories);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const city = typeof body?.city === 'string' ? body.city.trim() : '';
    const memory = typeof body?.memory === 'string' ? body.memory.trim() : '';

    if (!name || !city || !memory) {
      return NextResponse.json(
        { error: 'Name, city, and your memory are required.' },
        { status: 400 },
      );
    }

    const createdMemory = await addCommunityMemory({ name, city, memory });

    return NextResponse.json(
      { message: 'Memory submitted successfully.', item: createdMemory },
      { status: 201 },
    );
  } catch (error) {
    console.error('Community memory submission failed:', error);
    return NextResponse.json(
      { error: 'Something went wrong while saving the memory.' },
      { status: 500 },
    );
  }
}
