'use client';

import { useState, use, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { ProductGrid } from '@/components/product/product-grid';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { products, categories } from '@/data/products';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Best Sellers', value: 'popular' },
];

const slugToCategory: Record<string, string> = {
  'ready-to-wear': 'Ready to Wear',
  'accessories': 'Accessories',
  'footwear': 'Footwear',
  'watches': 'Watches',
  'bags': 'Bags & Luggage',
  'jewelry': 'Jewelry',
  'eyewear': 'Eyewear',
  'fragrance': 'Fragrance',
};

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [sortBy, setSortBy] = useState('newest');

  const categoryName = slugToCategory[slug] || slug.replace(/-/g, ' ');
  const category = categories.find((c) => c.slug === slug);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    const catName = slugToCategory[slug];
    if (catName) {
      filtered = filtered.filter(
        (p) => typeof p.category === 'object' && p.category.name === catName
      );
    }
    switch (sortBy) {
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'popular': filtered.sort((a, b) => b.sold - a.sold); break;
      default: filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return filtered;
  }, [slug, sortBy]);

  const displayName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  return (
    <>
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-muted/30">
        <Container>
          <Breadcrumb items={[{ label: 'Shop All', href: '/products' }, { label: displayName }]} />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">{displayName}</h1>
            {category && <p className="mt-3 text-muted-foreground max-w-lg">{category.description}</p>}
          </motion.div>
        </Container>
      </section>

      <div className="sticky top-16 lg:top-20 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <Container>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-muted-foreground">{filteredProducts.length} products</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="text-xs font-medium bg-transparent border-none outline-none cursor-pointer">
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </Container>
      </div>

      <Section spacing="md">
        <Container>
          <ProductGrid products={filteredProducts} columns={4} />
        </Container>
      </Section>
    </>
  );
}
