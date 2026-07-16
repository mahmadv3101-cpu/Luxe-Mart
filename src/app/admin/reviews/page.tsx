'use client';

import { Star, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { products } from '@/data/products';

export default function AdminReviewsPage() {
  const allReviews = products.flatMap((p) => 
    Array.from({ length: p.numReviews }, (_, i) => ({
      id: `${p._id}-${i}`,
      product: p.name,
      rating: p.rating,
      text: 'Exceptional quality and craftsmanship. Worth every penny.',
      author: `Customer ${i + 1}`,
      date: '2 days ago',
      status: i === 0 ? 'Approved' : 'Pending',
    }))
  ).slice(0, 10);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light">Reviews</h1>
        <p className="text-sm text-muted-foreground mt-1">{allReviews.length} reviews</p>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input type="text" placeholder="Search reviews..." className="w-full h-10 pl-9 pr-4 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
      </div>
      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Product</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Author</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Rating</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Review</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {allReviews.map((r, i) => (
              <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 text-sm">{r.product}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{r.author}</td>
                <td className="px-4 py-3"><div className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /><span className="text-sm">{r.rating}</span></div></td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell truncate max-w-[200px]">{r.text}</td>
                <td className="px-4 py-3">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', r.status === 'Approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30')}>{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
