'use client';

import { motion } from 'framer-motion';
import { Truck, Shield, RotateCcw, Gift, Headphones, Package } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

const benefits = [
  { icon: Truck, title: 'Complimentary Shipping', description: 'On all orders over $500' },
  { icon: Shield, title: 'Secure Payment', description: '256-bit SSL encryption' },
  { icon: RotateCcw, title: '30-Day Returns', description: 'Hassle-free returns' },
  { icon: Gift, title: 'Gift Wrapping', description: 'Signature packaging included' },
  { icon: Headphones, title: '24/7 Concierge', description: 'Personal shopping assistance' },
  { icon: Package, title: 'White Glove', description: 'Premium delivery service' },
];

export function BenefitsSection() {
  return (
    <Section spacing="md" className="bg-muted/30">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            The LUXE Experience
          </span>
          <h2 className="mt-3 text-2xl md:text-3xl font-light">Elevated service, always</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-center p-6 rounded-2xl bg-background border border-border hover:shadow-md transition-all"
              >
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-muted mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-medium">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
