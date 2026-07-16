'use client';

import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function ReturnsPage() {
  return (
    <div className="pt-28 pb-16">
      <Container className="max-w-3xl">
        <Breadcrumb items={[{ label: 'Returns & Exchanges' }]} />
        <h1 className="text-4xl md:text-5xl font-light mt-6 tracking-tight">Returns & exchanges</h1>
        <p className="text-muted-foreground mt-2">Hassle-free returns within 30 days of delivery.</p>

        <div className="mt-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-lg font-medium text-foreground">Return policy</h2>
          <p>We want you to love your purchase. If you are not completely satisfied, you may return any item within 30 days of delivery for a full refund or exchange.</p>
          <p>Items must be unworn, unwashed, and in their original condition with all tags and packaging attached. Footwear must be returned in the original shoebox.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">How to return</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>Log into your account and select the order containing the item you wish to return.</li>
            <li>Select the items and reason for return.</li>
            <li>Print your prepaid return label (complimentary for domestic returns).</li>
            <li>Pack the items securely in the original packaging.</li>
            <li>Drop off at any authorized shipping location.</li>
          </ol>

          <h2 className="text-lg font-medium text-foreground mt-8">Refund timeline</h2>
          <p>Once your return is received and inspected, we will process your refund within 5-7 business days. Refunds are issued to the original payment method. You will receive a confirmation email once the refund is processed.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">Exchanges</h2>
          <p>Exchanges are processed as a return and new order. Please initiate a return for the unwanted item and place a new order for the desired item. This ensures the fastest possible delivery.</p>

          <h2 className="text-lg font-medium text-foreground mt-8">International returns</h2>
          <p>We offer complimentary return shipping on all domestic orders (United States). International return shipping costs are the responsibility of the customer, unless the return is due to a LUXE MART error.</p>
        </div>
      </Container>
    </div>
  );
}
