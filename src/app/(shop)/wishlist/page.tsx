'use client';

import { Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ProductGrid } from '@/components/product/product-grid';
import { useWishlistStore } from '@/lib/store';
import { products } from '@/data/products';

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const wishlistProducts = products.filter((p) => items.includes(p._id));

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'Wishlist' }]} />
        <h1 className="text-3xl md:text-4xl font-light mt-6">Wishlist</h1>
        <p className="text-muted-foreground mt-1">{items.length} {items.length === 1 ? 'item' : 'items'} saved</p>

        <div className="mt-8">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="font-medium">Your wishlist is empty</p>
              <p className="text-sm text-muted-foreground mt-1">Save items you love to your wishlist</p>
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
