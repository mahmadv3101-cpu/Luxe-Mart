import { NextResponse } from 'next/server';
import { products } from '@/data/products';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';

  if (!query) {
    return NextResponse.json({ success: true, data: [] });
  }

  const q = query.toLowerCase();
  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      (typeof p.brand === 'object' && p.brand.name.toLowerCase().includes(q))
  ).slice(0, 10);

  return NextResponse.json({ success: true, data: results });
}
