'use client';

import { Plus, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const coupons = [
  { code: 'WELCOME10', type: 'Percentage', value: '10%', min: '$200', used: 145, limit: 500, status: 'Active', expiry: 'Dec 31, 2024' },
  { code: 'SUMMER200', type: 'Fixed', value: '$200', min: '$1,000', used: 32, limit: 100, status: 'Active', expiry: 'Sep 30, 2024' },
  { code: 'VIP500', type: 'Fixed', value: '$500', min: '$2,500', used: 8, limit: 50, status: 'Active', expiry: 'Dec 31, 2024' },
  { code: 'SALE20', type: 'Percentage', value: '20%', min: '$500', used: 200, limit: 200, status: 'Expired', expiry: 'Jul 4, 2024' },
];

export default function AdminCouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light">Coupons</h1>
          <p className="text-sm text-muted-foreground mt-1">{coupons.length} coupons</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Create Coupon</Button>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Code</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Type</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Value</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Usage</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Expiry</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.code} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 text-sm font-mono font-medium">{c.code}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{c.type}</td>
                <td className="px-4 py-3 text-sm font-medium">{c.value}</td>
                <td className="px-4 py-3 text-sm hidden sm:table-cell">{c.used}/{c.limit}</td>
                <td className="px-4 py-3">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', c.status === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 'bg-muted text-muted-foreground')}>{c.status}</span>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground hidden lg:table-cell">{c.expiry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
