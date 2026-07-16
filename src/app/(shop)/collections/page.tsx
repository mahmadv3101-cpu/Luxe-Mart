'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ProductGrid } from '@/components/product/product-grid';
import { products, categories, banners } from '@/data/products';

export default function CollectionsPage() {
  const featured = products.filter((p) => p.isFeatured);
  const heroBanner = banners[0];

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'Collections' }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">Collections</h1>
          <p className="mt-3 text-muted-foreground max-w-lg">Explore our curated collections, each telling a unique story of luxury and craftsmanship.</p>
        </motion.div>
      </Container>

      {/* Featured Collection */}
      {heroBanner && (
        <Section spacing="md">
          <Container>
            <div className="relative rounded-3xl overflow-hidden bg-charcoal-950 min-h-[400px] md:min-h-[500px]">
              <div className="absolute inset-0">
                <Image src={heroBanner.image} alt={heroBanner.title} fill className="object-cover opacity-60" sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-transparent" />
              </div>
              <div className="relative p-8 md:p-12 lg:p-16 flex items-center min-h-[400px] md:min-h-[500px]">
                <div className="max-w-xl">
                  <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">{heroBanner.subtitle}</span>
                  <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-light text-cream leading-tight">{heroBanner.title}</h2>
                  <p className="mt-4 text-cream/60 text-sm max-w-md">{heroBanner.description}</p>
                  <Link href={heroBanner.link || '/products'}><Button variant="accent" size="lg" className="mt-8 gap-2">{heroBanner.buttonText || 'Explore'} <ArrowRight className="h-4 w-4" /></Button></Link>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Categories as Collections */}
      <Section spacing="md">
        <Container>
          <h2 className="text-2xl md:text-3xl font-light mb-8">Shop by category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div key={cat._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link href={`/category/${cat.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                    <Image src={cat.image} alt={cat.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-all duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                      <h3 className="text-lg md:text-xl font-medium text-cream">{cat.name}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-cream/80 mt-2 group-hover:text-cream transition-colors">Explore <ArrowRight className="h-3 w-3" /></span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Products */}
      <Section spacing="md" className="bg-muted/30">
        <Container>
          <h2 className="text-2xl md:text-3xl font-light mb-8">Featured pieces</h2>
          <ProductGrid products={featured} columns={4} />
        </Container>
      </Section>
    </div>
  );
}
