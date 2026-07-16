'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';
import { useWishlistStore, useUIStore, useCartStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { Rating } from '@/components/ui/rating';
import { PriceDisplay } from '@/components/ui/price-display';
import { IconButton } from '@/components/ui/icon-button';
import { calculateDiscount } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: 'default' | 'minimal' | 'editorial';
}

export function ProductCard({ product, index = 0, variant = 'default' }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { setQuickViewOpen } = useUIStore();
  const { addItem } = useCartStore();
  const discount = product.compareAtPrice ? calculateDiscount(product.price, product.compareAtPrice) : 0;

  const mainImage = product.images[0];
  const hoverImage = product.images[1] || product.images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div
        className={cn(
          'relative overflow-hidden bg-muted rounded-2xl',
          variant === 'editorial' ? 'aspect-[4/5]' : 'aspect-[3/4]'
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Main Image */}
        <Image
          src={imageError ? '/placeholder.svg' : mainImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={cn(
            'object-cover transition-all duration-700 ease-out',
            isHovered ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
          )}
          onError={() => setImageError(true)}
        />

        {/* Hover Image */}
        {hoverImage && (
          <Image
            src={imageError ? '/placeholder.svg' : hoverImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={cn(
              'object-cover transition-all duration-700 ease-out absolute inset-0',
              isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            )}
            onError={() => setImageError(true)}
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isOnSale && discount > 0 && (
            <Badge variant="sale">-{discount}%</Badge>
          )}
          {product.isNewArrival && !product.isOnSale && (
            <Badge variant="new">New</Badge>
          )}
          {product.isBestSeller && !product.isNewArrival && !product.isOnSale && (
            <Badge variant="best">Best Seller</Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          >
            <IconButton
              icon={<Eye className="h-4 w-4" />}
              label="Quick view"
              size="sm"
              onClick={() => setQuickViewOpen(true, product)}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            <IconButton
              icon={
                <Heart
                  className={cn(
                    'h-4 w-4 transition-colors',
                    isInWishlist(product._id) && 'fill-destructive text-destructive'
                  )}
                />
              }
              label="Toggle wishlist"
              size="sm"
              onClick={() => toggleItem(product._id)}
            />
          </motion.div>
        </div>

        {/* Add to Cart Overlay */}
        <motion.div
          initial={{ y: 60 }}
          animate={{ y: isHovered ? 0 : 60 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 p-3"
        >
          <button
            onClick={() => addItem(product)}
            className="w-full h-11 bg-foreground text-background rounded-xl text-xs font-medium uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </motion.div>
      </div>

      {/* Info */}
      <div className="mt-4 px-1 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
            {typeof product.brand === 'object' ? product.brand.name : 'LUXE MART'}
          </span>
          <Rating value={product.rating} size="sm" reviewCount={product.numReviews} />
        </div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-foreground hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.hex}
                className="h-3.5 w-3.5 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
