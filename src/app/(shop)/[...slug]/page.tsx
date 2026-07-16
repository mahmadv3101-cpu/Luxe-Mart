'use client';

import Link from 'next/link';
import { use, useMemo } from 'react';
import { ArrowLeft, Package, Shield, Award, Leaf, Building, Newspaper, Cookie, Eye } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';

const pageContent: Record<string, { title: string; description: string; icon: React.ReactNode }> = {
  'gift-cards': {
    title: 'Gift Cards',
    description: 'Give the gift of luxury. Our digital gift cards can be redeemed across the entire LUXE MART collection.',
    icon: <Package className="h-12 w-12 text-accent" />,
  },
  'size-guide': {
    title: 'Size Guide',
    description: 'Find your perfect fit with our comprehensive size guide for ready-to-wear, footwear, and accessories.',
    icon: <Shield className="h-12 w-12 text-accent" />,
  },
  'craftsmanship': {
    title: 'Craftsmanship',
    description: 'Discover the artistry and meticulous attention to detail behind every LUXE MART piece, from atelier to you.',
    icon: <Award className="h-12 w-12 text-accent" />,
  },
  'sustainability': {
    title: 'Sustainability',
    description: 'Our commitment to a more responsible future through ethical sourcing, carbon-neutral operations, and circular fashion initiatives.',
    icon: <Leaf className="h-12 w-12 text-accent" />,
  },
  'careers': {
    title: 'Careers',
    description: 'Join the LUXE MART team. We are always looking for exceptional talent to help us redefine luxury retail.',
    icon: <Building className="h-12 w-12 text-accent" />,
  },
  'press': {
    title: 'Press',
    description: 'Explore the latest news, press releases, and media resources from LUXE MART.',
    icon: <Newspaper className="h-12 w-12 text-accent" />,
  },
  'cookies': {
    title: 'Cookie Policy',
    description: 'Learn about how LUXE MART uses cookies and similar technologies to enhance your browsing experience.',
    icon: <Cookie className="h-12 w-12 text-accent" />,
  },
  'accessibility': {
    title: 'Accessibility',
    description: 'LUXE MART is committed to ensuring digital accessibility for all users, regardless of ability.',
    icon: <Eye className="h-12 w-12 text-accent" />,
  },
};

export default function GenericPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = use(params);
  const pageSlug = slug[0];
  const content = pageContent[pageSlug];

  if (!content) {
    return (
      <div className="pt-28 pb-16">
        <Container className="flex flex-col items-center justify-center min-h-[50vh] text-center">
          <h1 className="text-6xl font-light text-muted-foreground/30">404</h1>
          <p className="mt-4 text-lg font-medium">Page not found</p>
          <p className="mt-2 text-sm text-muted-foreground">The page you are looking for does not exist.</p>
          <Link href="/" className="mt-6"><Button variant="accent" className="gap-2"><ArrowLeft className="h-4 w-4" /> Back to Home</Button></Link>
        </Container>
      </div>
    );
  }

  const displayName = content.title;

  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: displayName }]} />
        <div className="flex flex-col items-center text-center mt-12 py-12">
          <div className="mb-6">{content.icon}</div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight">{displayName}</h1>
          <p className="mt-4 text-muted-foreground max-w-md">{content.description}</p>
          <p className="mt-8 text-xs text-muted-foreground uppercase tracking-wider">Page coming soon</p>
          <div className="flex gap-3 mt-6">
            <Link href="/"><Button variant="accent" className="gap-2"><ArrowLeft className="h-4 w-4" /> Return Home</Button></Link>
            <Link href="/products"><Button variant="outline">Shop Collection</Button></Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
