'use client';

import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Divider } from '@/components/ui/divider';

export default function SettingsPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'My Account', href: '/account/dashboard' }, { label: 'Settings' }]} />
        <h1 className="text-3xl md:text-4xl font-light mt-6">Settings</h1>

        <div className="max-w-2xl mt-8 space-y-8">
          <div>
            <h2 className="text-lg font-medium mb-4">Profile</h2>
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" defaultValue="John" />
              <Input label="Last Name" defaultValue="Doe" />
            </div>
            <div className="mt-4">
              <Input label="Email" type="email" defaultValue="john@example.com" />
            </div>
            <div className="mt-4">
              <Input label="Phone" type="tel" defaultValue="+1 (555) 000-0000" />
            </div>
          </div>

          <Divider />

          <div>
            <h2 className="text-lg font-medium mb-4">Password</h2>
            <div className="space-y-4">
              <Input label="Current Password" type="password" />
              <Input label="New Password" type="password" />
              <Input label="Confirm New Password" type="password" />
            </div>
          </div>

          <Divider />

          <div>
            <h2 className="text-lg font-medium mb-4">Notifications</h2>
            <div className="space-y-3">
              {['New arrivals and collections', 'Private sales and exclusive offers', 'Order updates and shipping', 'Weekly newsletter'].map((item) => (
                <label key={item} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-foreground rounded" />
                  <span className="text-sm">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <Button>Save Changes</Button>
        </div>
      </Container>
    </div>
  );
}
