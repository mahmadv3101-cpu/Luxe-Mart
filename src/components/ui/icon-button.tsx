'use client';

import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  variant?: 'default' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  badge?: number;
  label: string;
}

const variantStyles = {
  default: 'bg-background border hover:bg-muted',
  ghost: 'hover:bg-muted',
  outline: 'border-2 hover:bg-muted',
};

const sizes = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-13 w-13',
};

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, icon, variant = 'ghost', size = 'md', badge, label, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center rounded-full transition-all',
          'hover:scale-105 active:scale-95',
          variantStyles[variant],
          sizes[size],
          className
        )}
        aria-label={label}
        {...props}
      >
        {icon}
        {badge !== undefined && badge > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center h-5 w-5 rounded-full bg-foreground text-background text-[10px] font-bold">
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
export { IconButton };
