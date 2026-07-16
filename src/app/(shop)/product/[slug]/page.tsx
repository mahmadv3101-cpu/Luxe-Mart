'use client';

import { useState, use, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Heart, ShoppingBag, Share2, Truck, RotateCcw, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Rating } from '@/components/ui/rating';
import { PriceDisplay } from '@/components/ui/price-display';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Tabs } from '@/components/ui/tabs';
import { ProductGrid } from '@/components/product/product-grid';
import { useCartStore, useWishlistStore } from '@/lib/store';
import { cn, calculateDiscount, getShippingEstimate } from '@/lib/utils';
import { products } from '@/data/products';
import { QuantitySelector } from '@/components/ui/quantity-selector';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <Container>
          <h1 className="text-2xl font-medium">Product not found</h1>
          <p className="text-muted-foreground mt-2">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/products">
            <Button className="mt-6">Browse Products</Button>
          </Link>
        </Container>
      </div>
    );
  }

  const discount = product.compareAtPrice ? calculateDiscount(product.price, product.compareAtPrice) : 0;
  const relatedProducts = products.filter(
    (p) => typeof p.category === 'object' && typeof product.category === 'object' && p.category._id === product.category._id && p._id !== product._id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const tabs = [
    {
      id: 'details', label: 'Details',
      content: <div className="text-sm text-muted-foreground leading-relaxed space-y-4">{product.description}</div>,
    },
    {
      id: 'specifications',
      label: 'Specifications',
      content: (
        <div className="grid grid-cols-2 gap-4 text-sm">
          {product.SKU && (
            <><span className="text-muted-foreground">SKU</span><span className="font-medium">{product.SKU}</span></>
          )}
          <span className="text-muted-foreground">Availability</span>
          <span className={cn('font-medium', product.inventory > 0 ? 'text-emerald-600' : 'text-destructive')}>
            {product.inventory > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
          {product.sizes && (
            <><span className="text-muted-foreground">Available Sizes</span><span className="font-medium">{product.sizes.join(', ')}</span></>
          )}
          {product.colors && (
            <><span className="text-muted-foreground">Available Colors</span><span className="font-medium">{product.colors.map(c => c.name).join(', ')}</span></>
          )}
        </div>
      ),
    },
    {
      id: 'shipping',
      label: 'Shipping & Returns',
      content: (
        <div className="space-y-4 text-sm text-muted-foreground">
          <div className="flex items-start gap-3">
            <Truck className="h-5 w-5 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Complimentary Shipping</p>
              <p>Express shipping on all orders over $500. Estimated delivery: {getShippingEstimate(3)} - {getShippingEstimate(5)}.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <RotateCcw className="h-5 w-5 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">30-Day Returns</p>
              <p>Items in original condition with tags may be returned within 30 days of delivery.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Authenticity Guaranteed</p>
              <p>Every item is verified for authenticity. Certificate of authenticity included with fine jewelry and watches.</p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="pt-20">
      <Container className="py-4">
        <Breadcrumb items={[
          { label: 'Shop All', href: '/products' },
          { label: typeof product.category === 'object' ? product.category.name : 'Category' },
          { label: product.name },
        ]} />
      </Container>

      <Container className="pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted group">
              <Image src={product.images[selectedImage]} alt={product.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              {product.isOnSale && discount > 0 && (
                <Badge variant="sale" size="md" className="absolute top-4 left-4">-{discount}% Off</Badge>
              )}
              {product.images.length > 1 && (
                <>
                  <button onClick={() => setSelectedImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button onClick={() => setSelectedImage((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={cn('relative w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all', selectedImage === i ? 'border-foreground' : 'border-transparent opacity-60 hover:opacity-100')}>
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6 lg:pt-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {typeof product.brand === 'object' ? product.brand.name : 'LUXE MART'}
              </span>
              <h1 className="text-3xl md:text-4xl font-light mt-1 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-3 mt-3">
                <Rating value={product.rating} showValue reviewCount={product.numReviews} />
              </div>
            </motion.div>

            <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
            <p className="text-sm text-muted-foreground leading-relaxed">{product.shortDescription}</p>

            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider mb-2">Color: <span className="text-muted-foreground normal-case">{selectedColor || 'Select'}</span></p>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button key={color.hex} onClick={() => setSelectedColor(color.name)} className={cn('h-9 w-9 rounded-full border-2 transition-all', selectedColor === color.name ? 'border-foreground scale-110' : 'border-border hover:border-foreground/50')} style={{ backgroundColor: color.hex }} title={color.name} />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-medium uppercase tracking-wider">Size: <span className="text-muted-foreground normal-case">{selectedSize || 'Select'}</span></p>
                  <button className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} className={cn('h-10 px-5 rounded-lg border text-sm font-medium transition-all', selectedSize === size ? 'bg-foreground text-background border-foreground' : 'bg-background text-foreground border-border hover:border-foreground')}>{size}</button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-xs font-medium uppercase tracking-wider mb-2">Quantity</p>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>

            <p className="text-sm">
              {product.inventory > 10 ? (
                <span className="flex items-center gap-1.5 text-emerald-600"><Check className="h-4 w-4" /> In Stock</span>
              ) : product.inventory > 0 ? (
                <span className="text-amber-600">Only {product.inventory} left in stock</span>
              ) : (
                <span className="text-destructive">Out of Stock</span>
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button size="xl" fullWidth onClick={handleAddToCart} disabled={product.inventory === 0} className="gap-2">
                {addedToCart ? <><Check className="h-5 w-5" /> Added to Cart</> : <><ShoppingBag className="h-5 w-5" /> Add to Cart</>}
              </Button>
              <Button variant="outline" size="xl" onClick={() => toggleItem(product._id)} className="gap-2">
                <Heart className={cn('h-5 w-5', isInWishlist(product._id) && 'fill-destructive text-destructive')} />
              </Button>
              <Button variant="outline" size="xl" className="gap-2">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <div className="pt-4"><Tabs tabs={tabs} variant="minimal" /></div>
          </div>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-light mb-8">Complete the look</h2>
          <ProductGrid products={relatedProducts} columns={4} />
        </Container>
      </div>
    </div>
  );
}
