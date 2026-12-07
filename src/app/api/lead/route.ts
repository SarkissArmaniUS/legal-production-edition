import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const data = await request.json().catch(() => ({}));
  return NextResponse.json({ success: true, data });
}
