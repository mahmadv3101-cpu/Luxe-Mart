'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { banners } from '@/data/products';

export function LuxuryBanner() {
  const banner = banners.find((b) => b.position === 'category');

  if (!banner) return null;

  return (
    <Section spacing="md" className="overflow-hidden">
      <Container>
        <div className="relative rounded-3xl overflow-hidden bg-charcoal-950">
          <div className="absolute inset-0">
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              className="object-cover opacity-60"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-transparent" />
          </div>

          <div className="relative grid md:grid-cols-2 gap-8 items-center min-h-[400px] md:min-h-[500px]">
            <div className="p-8 md:p-12 lg:p-16">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-medium uppercase tracking-[0.25em] text-accent"
              >
                {banner.subtitle || 'New Heights'}
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-3xl md:text-4xl lg:text-5xl font-light text-cream leading-tight"
              >
                {banner.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-4 text-cream/60 text-sm max-w-md"
              >
                {banner.description}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <Link href={banner.link || '/products'}>
                  <Button variant="accent" size="lg" className="gap-2">
                    {banner.buttonText || 'Discover'}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </div>
            <div className="hidden md:block" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
