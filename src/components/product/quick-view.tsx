'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Check, Minus, Plus } from 'lucide-react';
import { useUIStore, useCartStore, useWishlistStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Rating } from '@/components/ui/rating';
import { PriceDisplay } from '@/components/ui/price-display';
import { cn, calculateDiscount } from '@/lib/utils';
import { QuantitySelector } from '@/components/ui/quantity-selector';

export function QuickViewModal() {
  const { isQuickViewOpen, quickViewProduct, setQuickViewOpen } = useUIStore();
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  const product = quickViewProduct;
  if (!product) return null;

  const discount = product.compareAtPrice ? calculateDiscount(product.price, product.compareAtPrice) : 0;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuickViewOpen(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isQuickViewOpen && product && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setQuickViewOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl shadow-2xl"
          >
            <button
              onClick={() => setQuickViewOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-muted transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Gallery */}
              <div className="relative aspect-[4/5] md:aspect-auto md:h-[80vh] bg-muted">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {product.images.slice(0, 4).map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        'w-14 h-14 rounded-lg overflow-hidden border-2 transition-all',
                        selectedImage === i ? 'border-foreground' : 'border-transparent opacity-60'
                      )}
                    >
                      <div className="relative w-full h-full">
                        <Image src={img} alt="" fill className="object-cover" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-6 md:p-8 flex flex-col">
                <div className="flex-1 space-y-5">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                      {typeof product.brand === 'object' ? product.brand.name : 'LUXE MART'}
                    </span>
                    <h2 className="text-2xl font-medium mt-1">{product.name}</h2>
                    <div className="flex items-center gap-3 mt-2">
                      <Rating value={product.rating} showValue reviewCount={product.numReviews} />
                    </div>
                  </div>

                  <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {/* Colors */}
                  {product.colors && product.colors.length > 0 && (
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider mb-2">
                        Color: <span className="text-muted-foreground normal-case">{selectedColor || 'Select'}</span>
                      </p>
                      <div className="flex gap-2">
                        {product.colors.map((color) => (
                          <button
                            key={color.hex}
                            onClick={() => setSelectedColor(color.name)}
                            className={cn(
                              'h-8 w-8 rounded-full border-2 transition-all',
                              selectedColor === color.name ? 'border-foreground scale-110' : 'border-border'
                            )}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sizes */}
                  {product.sizes && product.sizes.length > 0 && (
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider mb-2">
                        Size: <span className="text-muted-foreground normal-case">{selectedSize || 'Select'}</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                              'h-9 px-4 rounded-lg border text-xs font-medium transition-all',
                              selectedSize === size
                                ? 'bg-foreground text-background border-foreground'
                                : 'bg-background text-foreground border-border hover:border-foreground'
                            )}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quantity */}
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider mb-2">Quantity</p>
                    <QuantitySelector value={quantity} onChange={setQuantity} />
                  </div>

                  {/* Inventory Status */}
                  <div className="flex items-center gap-2 text-sm">
                    {product.inventory > 10 ? (
                      <span className="flex items-center gap-1 text-emerald-600">
                        <Check className="h-4 w-4" /> In Stock
                      </span>
                    ) : product.inventory > 0 ? (
                      <span className="text-amber-600">Only {product.inventory} left</span>
                    ) : (
                      <span className="text-destructive">Out of Stock</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6 space-y-3">
                  <Button
                    fullWidth
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={product.inventory === 0}
                    className="gap-2"
                  >
                    {added ? (
                      <>Added to Cart <Check className="h-4 w-4" /></>
                    ) : (
                      <><ShoppingBag className="h-4 w-4" /> Add to Cart</>
                    )}
                  </Button>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      fullWidth
                      size="md"
                      onClick={() => toggleItem(product._id)}
                    >
                      <Heart className={cn('h-4 w-4', isInWishlist(product._id) && 'fill-current')} />
                      Wishlist
                    </Button>
                  </div>
                  <Link
                    href={`/product/${product.slug}`}
                    className="block text-center text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
                    onClick={() => setQuickViewOpen(false)}
                  >
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
