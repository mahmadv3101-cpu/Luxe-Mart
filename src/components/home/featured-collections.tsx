'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { categories } from '@/data/products';
import { cn } from '@/lib/utils';

export function FeaturedCollections() {
  const featuredCategories = categories.slice(0, 4);

  return (
    <Section spacing="lg">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Curated Collections
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-light tracking-tight">
            Discover by category
          </h2>
          <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto">
            Explore our carefully curated categories, each telling its own story of exceptional craftsmanship and design.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {featuredCategories.map((category, i) => (
            <motion.div
              key={category._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link href={`/products?category=${category.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-medium text-cream">{category.name}</h3>
                    <p className="text-sm text-cream/70 mt-1 hidden md:block">{category.description}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-cream/80 mt-2 group-hover:text-cream transition-colors">
                      Explore <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
