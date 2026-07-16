'use client';

import { CreditCard } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function PaymentsPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'My Account', href: '/account/dashboard' }, { label: 'Payment Methods' }]} />
        <h1 className="text-3xl md:text-4xl font-light mt-6">Payment Methods</h1>
        <p className="text-muted-foreground mt-1">Manage your saved payment methods.</p>
        <div className="mt-8 text-center py-20 rounded-2xl border border-dashed border-border">
          <CreditCard className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
          <p className="font-medium">No payment methods saved</p>
          <p className="text-sm text-muted-foreground mt-1">Add a card for faster checkout.</p>
          <Button className="mt-6">Add Card</Button>
        </div>
      </Container>
    </div>
  );
}
