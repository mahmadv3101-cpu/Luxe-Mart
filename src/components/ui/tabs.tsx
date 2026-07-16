'use client';

import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
  variant?: 'underline' | 'pills' | 'minimal';
}

export function Tabs({ tabs, defaultTab, className, variant = 'underline' }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  return (
    <div className={className}>
      <div className={cn(
        'flex',
        variant === 'underline' && 'border-b border-border',
        variant === 'pills' && 'gap-1 p-1 bg-muted rounded-xl',
        variant === 'minimal' && 'gap-4'
      )}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'relative whitespace-nowrap text-sm font-medium transition-colors',
              variant === 'underline' && 'px-4 py-3 -mb-px',
              variant === 'pills' && 'px-4 py-2 rounded-lg',
              variant === 'minimal' && 'px-2 py-2',
              activeTab === tab.id
                ? variant === 'underline'
                  ? 'text-foreground'
                  : 'text-foreground bg-background shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
            {variant === 'underline' && activeTab === tab.id && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
              />
            )}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tabs.map((tab) => (
          <div key={tab.id} className={cn(activeTab !== tab.id && 'hidden')}>
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
