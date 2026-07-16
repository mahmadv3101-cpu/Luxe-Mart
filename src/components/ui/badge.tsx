import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'sale' | 'new' | 'best' | 'outline' | 'success' | 'warning';
  size?: 'sm' | 'md';
}

const variantStyles = {
  default: 'bg-foreground text-background',
  sale: 'bg-destructive text-destructive-foreground',
  new: 'bg-accent text-accent-foreground',
  best: 'bg-charcoal-800 text-cream',
  outline: 'border border-foreground/20 text-foreground',
  success: 'bg-emerald-600 text-white',
  warning: 'bg-amber-500 text-white',
};

const sizes = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
};

export function Badge({ className, variant = 'default', size = 'sm', children, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center font-medium uppercase tracking-widest rounded-full',
        variantStyles[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
