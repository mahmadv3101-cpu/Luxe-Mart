'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { ProductGrid } from '@/components/product/product-grid';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/data/products';

export function TrendingProducts() {
  const trendingProducts = products.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <Section spacing="lg">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14"
        >
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Curated Selection
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-light tracking-tight">
              Trending now
            </h2>
          </div>
          <Link href="/products">
            <Button variant="outline" className="gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <ProductGrid products={trendingProducts} columns={4} />
      </Container>
    </Section>
  );
}
