import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { email } = body;

  if (!email) {
    return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
  }

  // Mock subscription
  return NextResponse.json({
    success: true,
    data: { email, subscribed: true },
    message: 'Successfully subscribed to the newsletter',
  });
}
