'use client';

import { motion } from 'framer-motion';
import { Package, Heart, MapPin, CreditCard, Settings, User, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { cn } from '@/lib/utils';

const accountLinks = [
  { icon: Package, label: 'Orders', href: '/account/orders', description: 'Track, return, or buy again', color: 'bg-blue-50 text-blue-600' },
  { icon: Heart, label: 'Wishlist', href: '/account/wishlist', description: 'Items you love', color: 'bg-rose-50 text-rose-600' },
  { icon: MapPin, label: 'Addresses', href: '/account/addresses', description: 'Manage shipping addresses', color: 'bg-emerald-50 text-emerald-600' },
  { icon: CreditCard, label: 'Payment Methods', href: '/account/payments', description: 'Saved cards & wallets', color: 'bg-purple-50 text-purple-600' },
  { icon: Settings, label: 'Settings', href: '/account/settings', description: 'Password & preferences', color: 'bg-amber-50 text-amber-600' },
  { icon: User, label: 'Profile', href: '/account/settings', description: 'Personal information', color: 'bg-sky-50 text-sky-600' },
];

export default function AccountDashboardPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'My Account' }]} />
        <div className="mt-6">
          <h1 className="text-3xl md:text-4xl font-light">Welcome back</h1>
          <p className="text-muted-foreground mt-1">Manage your account, orders, and preferences.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { icon: Package, label: 'Orders', value: '3', color: 'bg-blue-50 dark:bg-blue-900/20' },
            { icon: TrendingUp, label: 'Total Spent', value: '$12,450', color: 'bg-emerald-50 dark:bg-emerald-900/20' },
            { icon: Heart, label: 'Wishlist', value: '7', color: 'bg-rose-50 dark:bg-rose-900/20' },
            { icon: Clock, label: 'Member Since', value: '2024', color: 'bg-amber-50 dark:bg-amber-900/20' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn('p-4 md:p-6 rounded-2xl border border-border', stat.color)}
              >
                <Icon className="h-5 w-5" />
                <p className="text-2xl font-semibold mt-3">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Account Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {accountLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-border hover:border-foreground/30 hover:shadow-sm transition-all group"
                >
                  <div className={cn('p-3 rounded-xl', link.color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium group-hover:text-accent transition-colors">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-light">Recent Orders</h2>
            <Link href="/account/orders" className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4">View All</Link>
          </div>
          <div className="text-center py-12 rounded-2xl border border-dashed border-border">
            <Package className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No orders yet</p>
            <Link href="/products" className="text-sm text-foreground underline underline-offset-4 mt-1 inline-block">Start Shopping</Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
