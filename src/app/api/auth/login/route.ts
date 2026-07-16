import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ success: false, error: 'Email and password required' }, { status: 400 });
  }

  // Mock authentication
  if (email === 'admin@luxemart.com' && password === 'admin123') {
    const token = 'mock-jwt-token-' + Date.now();
    return NextResponse.json({
      success: true,
      data: {
        token,
        user: {
          _id: 'user-1',
          name: 'John Doe',
          email: 'admin@luxemart.com',
          role: 'admin',
        },
      },
    });
  }

  return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
}
