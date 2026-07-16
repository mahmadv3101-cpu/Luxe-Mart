'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight, Shield, Truck } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Input } from '@/components/ui/input';
import { QuantitySelector } from '@/components/ui/quantity-selector';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { products } from '@/data/products';
import { ProductGrid } from '@/components/product/product-grid';

export default function CartPage() {
  const { items, itemCount, subtotal, removeItem, updateQuantity } = useCartStore();
  const shipping = subtotal >= 500 ? 0 : 25;
  const estimatedTax = subtotal * 0.08875;
  const total = subtotal + shipping + estimatedTax;

  const crossSellProducts = products.filter((p) => p.isBestSeller).slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20">
        <Container>
          <div className="max-w-md mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-light">Your bag is empty</h1>
            <p className="text-muted-foreground mt-3">Discover our latest collection of luxury essentials.</p>
            <Link href="/products">
              <Button className="mt-8">Continue Shopping</Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'Shopping Bag' }]} />
        <h1 className="text-3xl md:text-4xl font-light mt-6">Shopping Bag</h1>
        <p className="text-muted-foreground mt-1">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mt-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <motion.div
                key={`${item.product._id}-${item.size}-${item.color}`}
                layout
                className="flex gap-4 p-4 rounded-2xl border border-border"
              >
                <div className="relative w-24 h-28 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        {typeof item.product.brand === 'object' ? item.product.brand.name : 'LUXE MART'}
                      </p>
                      <h3 className="text-sm font-medium mt-0.5">{item.product.name}</h3>
                      {item.size && <p className="text-xs text-muted-foreground mt-0.5">Size: {item.size}</p>}
                      {item.color && <p className="text-xs text-muted-foreground">Color: {item.color}</p>}
                    </div>
                    <p className="text-sm font-semibold">{formatPrice(item.product.price)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <QuantitySelector value={item.quantity} onChange={(q) => updateQuantity(item.product._id, q)} size="sm" />
                    <button onClick={() => removeItem(item.product._id)} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Coupon */}
            <div className="flex gap-3 pt-4">
              <Input placeholder="Enter coupon code" className="max-w-xs" />
              <Button variant="outline" size="md">Apply</Button>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-6 rounded-2xl border border-border bg-card space-y-4">
              <h2 className="text-lg font-medium">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? <span className="text-emerald-600">Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Tax</span>
                  <span>{formatPrice(estimatedTax)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <Button fullWidth size="lg" className="gap-2 mt-2">
                  Checkout <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <div className="space-y-2 pt-2">
                <p className="flex items-center gap-2 text-xs text-muted-foreground"><Shield className="h-3.5 w-3.5" /> Secure checkout with SSL encryption</p>
                <p className="flex items-center gap-2 text-xs text-muted-foreground"><Truck className="h-3.5 w-3.5" /> Free shipping on orders over $500</p>
              </div>
              <Link href="/products" className="block text-center text-xs text-muted-foreground hover:text-foreground transition-colors pt-2">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Cross Sell */}
        {crossSellProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-light mb-6">You may also like</h2>
            <ProductGrid products={crossSellProducts} columns={4} />
          </div>
        )}
      </Container>
    </div>
  );
}
