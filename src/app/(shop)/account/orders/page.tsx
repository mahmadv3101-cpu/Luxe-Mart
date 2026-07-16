'use client';

import { Package, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';

export default function OrdersPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'My Account', href: '/account/dashboard' }, { label: 'Orders' }]} />
        <h1 className="text-3xl md:text-4xl font-light mt-6">Orders</h1>
        <p className="text-muted-foreground mt-1">View and track your orders.</p>

        <div className="mt-8 text-center py-20 rounded-2xl border border-dashed border-border">
          <Package className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
          <p className="font-medium">No orders yet</p>
          <p className="text-sm text-muted-foreground mt-1">When you place an order, it will appear here.</p>
          <Link href="/products"><Button className="mt-6">Start Shopping</Button></Link>
        </div>
      </Container>
    </div>
  );
}
