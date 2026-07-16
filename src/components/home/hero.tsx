'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { banners } from '@/data/products';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const heroBanners = banners.filter((b) => b.position === 'hero' || b.position === 'featured').slice(0, 3);

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  if (heroBanners.length === 0) return null;

  const banner = heroBanners[current];

  return (
    <section className="relative h-screen min-h-[600px] max-h-[1080px] overflow-hidden bg-charcoal-950">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4"
            >
              {banner.subtitle || 'Summer Solstice Collection'}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-cream leading-[0.95] tracking-tight"
            >
              {banner.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-6 text-base sm:text-lg text-cream/70 max-w-lg leading-relaxed"
            >
              {banner.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Link href={banner.link || '/products'}>
                <Button size="xl" variant="accent" className="gap-2">
                  {banner.buttonText || 'Explore Collection'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/category/ready-to-wear">
                <Button size="xl" variant="outline" className="border-cream/30 text-cream hover:bg-cream hover:text-charcoal-950 gap-2">
                  View Lookbook
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {heroBanners.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
          <button
            onClick={() => goTo(current === 0 ? heroBanners.length - 1 : current - 1)}
            className="p-2 rounded-full border border-cream/30 text-cream/60 hover:text-cream hover:bg-cream/10 transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {heroBanners.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500',
                  i === current ? 'w-8 bg-cream' : 'w-1.5 bg-cream/30'
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => goTo((current + 1) % heroBanners.length)}
            className="p-2 rounded-full border border-cream/30 text-cream/60 hover:text-cream hover:bg-cream/10 transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
