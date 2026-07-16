'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { brands } from '@/data/products';

export function FeaturedBrands() {
  return (
    <Section spacing="md">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Featured Houses
          </span>
          <h2 className="mt-3 text-2xl md:text-3xl font-light">Our brands</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10">
          {brands.map((brand, i) => (
            <motion.div
              key={brand._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center justify-center p-6 md:p-8 rounded-2xl bg-muted/50 hover:bg-muted transition-colors group"
            >
              <span className="text-lg md:text-xl font-bold tracking-wider text-foreground/60 group-hover:text-foreground transition-colors">
                {brand.name}
              </span>
              <p className="text-xs text-muted-foreground mt-2 text-center">{brand.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
