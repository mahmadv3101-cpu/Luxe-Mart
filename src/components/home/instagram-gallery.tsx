'use client';

import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SITE } from '@/lib/constants';

const galleryImages = [
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80',
  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=80',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
  'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80',
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80',
];

export function InstagramGallery() {
  return (
    <Section spacing="sm">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Follow Us
          </span>
          <h2 className="mt-2 text-2xl md:text-3xl font-light">
            @luxemart on Instagram
          </h2>
        </motion.div>
      </Container>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
        {galleryImages.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="relative aspect-square overflow-hidden group cursor-pointer"
          >
            <Image
              src={src}
              alt={`Instagram ${i + 1}`}
              fill
              sizes="(max-width: 768px) 33vw, 16.67vw"
              className="object-cover transition-all duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
              <Camera className="h-6 w-6 text-cream opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </div>
          </motion.div>
        ))}
      </div>

      <Container className="mt-6 text-center">
        <Link
          href={`#`}
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
        >
          <Camera className="h-4 w-4" />
          Follow us @luxemart
        </Link>
      </Container>
    </Section>
  );
}
