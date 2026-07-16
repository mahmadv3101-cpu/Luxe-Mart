'use client';

import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Package } from 'lucide-react';
import { cn } from '@/lib/utils';

const metrics = [
  { icon: DollarSign, label: 'Total Revenue', value: '$284,500', change: '+12.5%', trend: 'up', color: 'text-emerald-600' },
  { icon: ShoppingBag, label: 'Total Orders', value: '1,842', change: '+8.2%', trend: 'up', color: 'text-blue-600' },
  { icon: Users, label: 'New Customers', value: '584', change: '+22.4%', trend: 'up', color: 'text-purple-600' },
  { icon: Package, label: 'Avg. Order Value', value: '$342', change: '-3.1%', trend: 'down', color: 'text-amber-600' },
];

const revenueData = [
  { month: 'Jan', value: 18200 },
  { month: 'Feb', value: 22400 },
  { month: 'Mar', value: 28100 },
  { month: 'Apr', value: 25300 },
  { month: 'May', value: 31200 },
  { month: 'Jun', value: 36800 },
];

export default function AdminAnalyticsPage() {
  const maxVal = Math.max(...revenueData.map((d) => d.value));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your store&apos;s performance.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="p-4 md:p-6 rounded-2xl border border-border">
              <Icon className={cn('h-5 w-5', m.color)} />
              <p className="text-2xl font-semibold mt-3">{m.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
              <span className={cn('flex items-center gap-0.5 text-xs font-medium mt-1', m.trend === 'up' ? 'text-emerald-600' : 'text-destructive')}>
                {m.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {m.change}
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl border border-border">
        <h2 className="text-lg font-medium mb-6">Revenue Overview</h2>
        <div className="flex items-end justify-between gap-2 h-48">
          {revenueData.map((d) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground">${(d.value / 1000).toFixed(0)}k</span>
              <div className="w-full rounded-lg bg-accent/20" style={{ height: `${(d.value / maxVal) * 100}%` }}>
                <div className="w-full h-full rounded-lg bg-accent" style={{ height: `${(d.value / maxVal) * 100}%` }} />
              </div>
              <span className="text-xs text-muted-foreground">{d.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
