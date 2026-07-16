'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Input } from '@/components/ui/input';
import { ProductGrid } from '@/components/product/product-grid';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { products } from '@/data/products';
import { SITE } from '@/lib/constants';

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        (typeof p.brand === 'object' && p.brand.name.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'Search' }]} />
        <div className="max-w-2xl mx-auto mt-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-14 pl-12 pr-12 bg-transparent text-lg border-b-2 border-foreground/20 focus:border-foreground outline-none transition-colors"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                <X className="h-5 w-5 text-muted-foreground hover:text-foreground" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-8">
          {query ? (
            <>
              <p className="text-sm text-muted-foreground mb-6">{results.length} results for &ldquo;{query}&rdquo;</p>
              <ProductGrid products={results} columns={4} />
            </>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              <p>Start typing to search our collection</p>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
