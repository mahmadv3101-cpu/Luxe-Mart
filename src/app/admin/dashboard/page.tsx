'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, DollarSign, Users, Package, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { icon: DollarSign, label: 'Revenue', value: '$284,500', change: '+12.5%', trend: 'up', color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' },
  { icon: ShoppingBag, label: 'Orders', value: '1,842', change: '+8.2%', trend: 'up', color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' },
  { icon: Users, label: 'Customers', value: '12,430', change: '+22.4%', trend: 'up', color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600' },
  { icon: Package, label: 'Products', value: '1,256', change: '-3.1%', trend: 'down', color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600' },
];

const recentOrders = [
  { id: 'LM-001', customer: 'Isabella Rossi', items: 3, total: '$4,280', status: 'Shipped', date: '2 hours ago' },
  { id: 'LM-002', customer: 'James Chen', items: 1, total: '$1,200', status: 'Processing', date: '4 hours ago' },
  { id: 'LM-003', customer: 'Amara Okafor', items: 2, total: '$3,450', status: 'Pending', date: '6 hours ago' },
  { id: 'LM-004', customer: 'Pierre Dubois', items: 1, total: '$12,500', status: 'Delivered', date: '1 day ago' },
  { id: 'LM-005', customer: 'Sofia Laurent', items: 4, total: '$6,720', status: 'Shipped', date: '1 day ago' },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back, John. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 md:p-6 rounded-2xl border border-border"
            >
              <div className="flex items-center justify-between">
                <div className={cn('p-2.5 rounded-xl', stat.color)}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className={cn('flex items-center gap-0.5 text-xs font-medium', stat.trend === 'up' ? 'text-emerald-600' : 'text-destructive')}>
                  {stat.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-semibold mt-4">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="p-6 rounded-2xl border border-border">
          <h2 className="text-lg font-medium mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.id} &middot; {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{order.total}</p>
                  <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full', statusColors[order.status])}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 rounded-2xl border border-border">
          <h2 className="text-lg font-medium mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add Product', desc: 'Create a new product', color: 'bg-blue-50 dark:bg-blue-900/20' },
              { label: 'View Orders', desc: 'Manage incoming orders', color: 'bg-emerald-50 dark:bg-emerald-900/20' },
              { label: 'Create Coupon', desc: 'Set up promotions', color: 'bg-amber-50 dark:bg-amber-900/20' },
              { label: 'Analytics', desc: 'View reports', color: 'bg-purple-50 dark:bg-purple-900/20' },
            ].map((action) => (
              <button key={action.label} className={cn('p-4 rounded-xl text-left transition-all hover:shadow-sm', action.color)}>
                <p className="text-sm font-medium">{action.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{action.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
