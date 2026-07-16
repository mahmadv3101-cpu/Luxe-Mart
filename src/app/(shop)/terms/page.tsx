'use client';

import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function TermsPage() {
  return (
    <div className="pt-28 pb-16">
      <Container className="max-w-3xl">
        <Breadcrumb items={[{ label: 'Terms of Service' }]} />
        <h1 className="text-4xl md:text-5xl font-light mt-6 tracking-tight">Terms of Service</h1>
        <p className="text-muted-foreground mt-2">Last updated: July 2026</p>

        <div className="mt-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-lg font-medium text-foreground mt-8">1. Acceptance of Terms</h2>
          <p>By accessing and using the LUXE MART website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">2. Products and Pricing</h2>
          <p>All prices are listed in USD and are subject to change without notice. We reserve the right to modify or discontinue any product at any time. All product descriptions and images are for illustrative purposes; actual products may vary slightly.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">3. Orders and Payment</h2>
          <p>By placing an order, you agree to provide accurate and complete information. We reserve the right to refuse or cancel any order. Payment is due at the time of purchase.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">4. Shipping and Returns</h2>
          <p>Please refer to our Shipping and Returns policies for detailed information about delivery times, costs, and return procedures.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">5. Intellectual Property</h2>
          <p>All content on this website, including text, images, logos, and designs, is the property of LUXE MART and is protected by applicable intellectual property laws.</p>
        </div>
      </Container>
    </div>
  );
}
