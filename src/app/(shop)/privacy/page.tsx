'use client';

import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-16">
      <Container className="max-w-3xl">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
        <h1 className="text-4xl md:text-5xl font-light mt-6 tracking-tight">Privacy Policy</h1>
        <p className="text-muted-foreground mt-2">Last updated: July 2026</p>

        <div className="mt-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>At LUXE MART, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Information we collect</h2>
          <p>We collect information you provide directly, such as your name, email address, phone number, shipping address, and payment information when you make a purchase or create an account.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">How we use your information</h2>
          <p>We use your information to process orders, provide customer service, send personalized recommendations, and improve your shopping experience. We do not sell your personal information to third parties.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Data security</h2>
          <p>We implement industry-standard security measures including 256-bit SSL encryption to protect your data during transmission. Your payment information is processed securely by our payment partners and is never stored on our servers.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Your rights</h2>
          <p>You have the right to access, correct, or delete your personal data at any time. You can manage your preferences through your account settings or by contacting our concierge team.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Contact</h2>
          <p>If you have any questions about this policy, please contact us at privacy@luxemart.com.</p>
        </div>
      </Container>
    </div>
  );
}
