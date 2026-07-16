'use client';

import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'md' }: QuantitySelectorProps) {
  return (
    <div className={cn(
      'inline-flex items-center border rounded-lg overflow-hidden',
      size === 'sm' ? 'h-8' : 'h-11'
    )}>
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn(
          'flex items-center justify-center transition-colors hover:bg-muted disabled:opacity-30',
          size === 'sm' ? 'w-8' : 'w-11'
        )}
      >
        <Minus className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />
      </button>
      <span className={cn(
        'flex items-center justify-center border-x font-medium tabular-nums',
        size === 'sm' ? 'w-10 text-xs' : 'w-14 text-sm'
      )}>
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn(
          'flex items-center justify-center transition-colors hover:bg-muted disabled:opacity-30',
          size === 'sm' ? 'w-8' : 'w-11'
        )}
      >
        <Plus className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />
      </button>
    </div>
  );
}
