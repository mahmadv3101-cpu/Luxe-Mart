'use client';

import { motion } from 'framer-motion';
import { Check, Package, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SITE } from '@/lib/constants';

export default function CheckoutSuccessPage() {
  const orderNumber = 'LM-' + Math.random().toString(36).toUpperCase().slice(2, 10);

  return (
    <div className="pt-28 pb-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-50 dark:bg-emerald-900/20 mb-8">
            <Check className="h-10 w-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-light">Order confirmed</h1>
          <p className="text-muted-foreground mt-3">
            Thank you for your purchase. Your order has been placed and is being processed.
          </p>
          <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-border">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">Order Number</p>
            <p className="text-2xl font-medium tracking-tight">{orderNumber}</p>
            <p className="text-xs text-muted-foreground mt-3">
              A confirmation email has been sent to your registered email address.
            </p>
          </div>
          <div className="mt-2 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3 text-left">
              <Package className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-amber-800 dark:text-amber-300">Estimated Delivery</p>
                <p className="text-amber-700 dark:text-amber-400">3-5 business days</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
            <Link href="/account/orders">
              <Button variant="outline" className="gap-2">
                View Order <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/products">
              <Button className="gap-2">
                Continue Shopping <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
