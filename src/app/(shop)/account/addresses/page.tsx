'use client';

import { MapPin, Plus } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';

export default function AddressesPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'My Account', href: '/account/dashboard' }, { label: 'Addresses' }]} />
        <div className="flex items-center justify-between mt-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-light">Addresses</h1>
            <p className="text-muted-foreground mt-1">Manage your shipping and billing addresses.</p>
          </div>
          <Button variant="outline" className="gap-2"><Plus className="h-4 w-4" /> Add New</Button>
        </div>

        <div className="mt-8 text-center py-20 rounded-2xl border border-dashed border-border">
          <MapPin className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
          <p className="font-medium">No addresses saved</p>
          <p className="text-sm text-muted-foreground mt-1">Add an address for faster checkout.</p>
          <Button className="mt-6" variant="outline" size="sm">Add Address</Button>
        </div>
      </Container>
    </div>
  );
}
