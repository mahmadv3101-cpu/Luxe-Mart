'use client';

import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const shippingPolicies = [
  {
    region: 'United States',
    standard: '3-5 business days',
    express: '1-2 business days',
    overnight: 'Next business day',
    cost: 'Free on orders over $500',
  },
  {
    region: 'Europe',
    standard: '5-8 business days',
    express: '2-4 business days',
    overnight: '—',
    cost: 'Free on orders over €800',
  },
  {
    region: 'Asia Pacific',
    standard: '7-10 business days',
    express: '3-5 business days',
    overnight: '—',
    cost: 'Free on orders over $1,000',
  },
  {
    region: 'Rest of World',
    standard: '10-14 business days',
    express: '5-7 business days',
    overnight: '—',
    cost: 'Free on orders over $1,500',
  },
];

export default function ShippingPage() {
  return (
    <div className="pt-28 pb-16">
      <Container className="max-w-4xl">
        <Breadcrumb items={[{ label: 'Shipping' }]} />
        <h1 className="text-4xl md:text-5xl font-light mt-6 tracking-tight">Shipping information</h1>
        <p className="text-muted-foreground mt-2 max-w-lg">
          LUXE MART offers complimentary shipping on all orders over $500. Each order is carefully packaged and insured.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 pr-4 font-medium">Region</th>
                <th className="text-left py-3 pr-4 font-medium">Standard</th>
                <th className="text-left py-3 pr-4 font-medium">Express</th>
                <th className="text-left py-3 pr-4 font-medium">Overnight</th>
                <th className="text-left py-3 font-medium">Cost</th>
              </tr>
            </thead>
            <tbody>
              {shippingPolicies.map((p) => (
                <tr key={p.region} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-medium">{p.region}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{p.standard}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{p.express}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{p.overnight}</td>
                  <td className="py-3 text-muted-foreground">{p.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-lg font-medium text-foreground">Packaging & handling</h2>
          <p>All items are expertly packaged in our signature LUXE MART boxes with premium tissue paper and authenticity cards. Gift wrapping is complimentary upon request.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Order tracking</h2>
          <p>Once your order is dispatched, you will receive a confirmation email with a tracking number and link to monitor your delivery in real time.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Duties & taxes</h2>
          <p>All applicable duties and taxes are calculated at checkout. LUXE MART handles customs clearance for international orders to ensure a seamless delivery experience.</p>
        </div>
      </Container>
    </div>
  );
}
