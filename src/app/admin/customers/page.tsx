'use client';

import { Search, Users } from 'lucide-react';

const customers = [
  { name: 'Isabella Rossi', email: 'isabella@example.com', orders: 12, spent: '$28,400', joined: 'Jan 2024' },
  { name: 'James Chen', email: 'james@example.com', orders: 8, spent: '$15,200', joined: 'Feb 2024' },
  { name: 'Amara Okafor', email: 'amara@example.com', orders: 15, spent: '$42,100', joined: 'Dec 2023' },
  { name: 'Pierre Dubois', email: 'pierre@example.com', orders: 6, spent: '$18,900', joined: 'Mar 2024' },
  { name: 'Sofia Laurent', email: 'sofia@example.com', orders: 22, spent: '$67,300', joined: 'Nov 2023' },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light">Customers</h1>
        <p className="text-sm text-muted-foreground mt-1">{customers.length} customers</p>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input type="text" placeholder="Search customers..." className="w-full h-10 pl-9 pr-4 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring" />
      </div>
      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Customer</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Orders</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Spent</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Joined</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.email} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3"><p className="text-sm font-medium">{c.name}</p><p className="text-xs text-muted-foreground">{c.email}</p></td>
                <td className="px-4 py-3 text-sm hidden sm:table-cell">{c.orders}</td>
                <td className="px-4 py-3 text-sm hidden md:table-cell">{c.spent}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
