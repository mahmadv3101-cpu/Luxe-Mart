'use client';

import { Package, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const orders = [
  { id: 'LM-001', customer: 'Isabella Rossi', items: 3, total: '$4,280', status: 'Shipped', date: '2 hours ago', payment: 'Paid' },
  { id: 'LM-002', customer: 'James Chen', items: 1, total: '$1,200', status: 'Processing', date: '4 hours ago', payment: 'Paid' },
  { id: 'LM-003', customer: 'Amara Okafor', items: 2, total: '$3,450', status: 'Pending', date: '6 hours ago', payment: 'Pending' },
  { id: 'LM-004', customer: 'Pierre Dubois', items: 1, total: '$12,500', status: 'Delivered', date: '1 day ago', payment: 'Paid' },
  { id: 'LM-005', customer: 'Sofia Laurent', items: 4, total: '$6,720', status: 'Shipped', date: '1 day ago', payment: 'Paid' },
  { id: 'LM-006', customer: 'Marcus Webb', items: 2, total: '$2,900', status: 'Cancelled', date: '2 days ago', payment: 'Refunded' },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Cancelled: 'bg-muted text-muted-foreground',
};

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light">Orders</h1>
          <p className="text-sm text-muted-foreground mt-1">{orders.length} orders</p>
        </div>
        <Button variant="outline">Export</Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input type="text" placeholder="Search orders..." className="w-full h-10 pl-9 pr-4 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <select className="h-10 px-3 rounded-lg border border-input bg-background text-sm">
          <option>All Status</option>
          <option>Pending</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Order</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Customer</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Total</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Payment</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer">
                <td className="px-4 py-3 text-sm font-medium">{order.id}</td>
                <td className="px-4 py-3 text-sm hidden md:table-cell">{order.customer}</td>
                <td className="px-4 py-3 text-sm font-medium">{order.total}</td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', order.payment === 'Paid' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30')}>{order.payment}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', statusColors[order.status])}>{order.status}</span>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground hidden lg:table-cell">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
