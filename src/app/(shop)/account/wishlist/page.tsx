'use client';

import { Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/components/product/product-grid';
import { useWishlistStore } from '@/lib/store';
import { products } from '@/data/products';

export default function AccountWishlistPage() {
  const { items } = useWishlistStore();
  const wishlistProducts = products.filter((p) => items.includes(p._id));

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'My Account', href: '/account/dashboard' }, { label: 'Wishlist' }]} />
        <h1 className="text-3xl md:text-4xl font-light mt-6">Wishlist</h1>
        <p className="text-muted-foreground mt-1">{items.length} items saved</p>
        <div className="mt-8">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-20 rounded-2xl border border-dashed border-border">
              <Heart className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
              <p className="font-medium">Your wishlist is empty</p>
              <Link href="/products"><Button className="mt-6">Discover Products</Button></Link>
            </div>
          ) : (
            <ProductGrid products={wishlistProducts} columns={4} />
          )}
        </div>
      </Container>
    </div>
  );
}
