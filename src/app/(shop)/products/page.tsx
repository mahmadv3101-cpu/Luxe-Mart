'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List, LayoutGrid } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductGrid } from '@/components/product/product-grid';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { products } from '@/data/products';
import { cn } from '@/lib/utils';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Best Sellers', value: 'popular' },
];

const categories = [
  'All', 'Ready to Wear', 'Accessories', 'Footwear', 'Watches', 'Bags & Luggage', 'Jewelry', 'Eyewear', 'Fragrance',
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    if (activeCategory !== 'All') {
      filtered = filtered.filter(
        (p) => typeof p.category === 'object' && p.category.name === activeCategory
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
  }, [activeCategory, sortBy]);

  return (
    <>
      {/* Hero Banner */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 bg-muted/30">
        <Container>
          <Breadcrumb items={[{ label: 'Shop All' }]} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">Shop All</h1>
            <p className="mt-3 text-muted-foreground max-w-lg">
              Discover our complete collection of luxury essentials, from ready-to-wear to fine jewelry.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Filters Bar */}
      <div className="sticky top-16 lg:top-20 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <Container>
          <div className="flex items-center justify-between py-3 gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all',
                    activeCategory === cat
                      ? 'bg-foreground text-background'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-medium bg-transparent border-none outline-none cursor-pointer"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="hidden sm:flex items-center gap-1 border-l border-border pl-3">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn('p-1.5 rounded-md transition-colors', viewMode === 'grid' ? 'bg-muted' : 'hover:bg-muted')}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn('p-1.5 rounded-md transition-colors', viewMode === 'list' ? 'bg-muted' : 'hover:bg-muted')}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {filteredProducts.length} products
              </span>
            </div>
          </div>
        </Container>
      </div>

      {/* Products */}
      <Section spacing="md">
        <Container>
          <ProductGrid products={filteredProducts} columns={viewMode === 'grid' ? 4 : 3} />
        </Container>
      </Section>
    </>
  );
}
