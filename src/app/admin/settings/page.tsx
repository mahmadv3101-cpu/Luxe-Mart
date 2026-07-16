'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Divider } from '@/components/ui/divider';
import { SITE } from '@/lib/constants';

export default function AdminSettingsPage() {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-light">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your store configuration.</p>
      </div>

      <div>
        <h2 className="text-lg font-medium mb-4">General</h2>
        <div className="space-y-4">
          <Input label="Store Name" defaultValue={SITE.name} />
          <Input label="Tagline" defaultValue={SITE.tagline} />
          <Input label="Email" defaultValue={SITE.email} />
          <Input label="Phone" defaultValue={SITE.phone} />
        </div>
      </div>

      <Divider />

      <div>
        <h2 className="text-lg font-medium mb-4">Shipping</h2>
        <div className="space-y-4">
          <Input label="Free Shipping Threshold ($)" defaultValue="500" type="number" />
          <Input label="Standard Shipping Cost ($)" defaultValue="0" type="number" />
          <Input label="Express Shipping Cost ($)" defaultValue="25" type="number" />
        </div>
      </div>

      <Divider />

      <div>
        <h2 className="text-lg font-medium mb-4">Tax</h2>
        <div className="space-y-4">
          <Input label="Tax Rate (%)" defaultValue="8.875" type="number" />
          <Input label="Default Currency" defaultValue="USD" />
        </div>
      </div>

      <Button>Save Changes</Button>
    </div>
  );
}
