import { cn, formatPrice, calculateDiscount } from '@/lib/utils';

interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
};

export function PriceDisplay({ price, compareAtPrice, size = 'md', className }: PriceDisplayProps) {
  const discount = compareAtPrice ? calculateDiscount(price, compareAtPrice) : 0;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className={cn('font-semibold', sizeStyles[size])}>
        {formatPrice(price)}
      </span>
      {compareAtPrice && compareAtPrice > price && (
        <>
          <span className={cn('text-muted-foreground line-through', sizeStyles[size])}>
            {formatPrice(compareAtPrice)}
          </span>
          <span className="text-xs font-medium text-destructive bg-destructive/10 px-1.5 py-0.5 rounded-full">
            -{discount}%
          </span>
        </>
      )}
    </div>
  );
}
