'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Globe, Share2, MessageCircle, Video, ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SITE, FOOTER_LINKS } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="relative bg-charcoal-950 text-cream">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <Container className="py-16 md:py-20">
          <div className="max-w-2xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-medium uppercase tracking-[0.25em] text-cream/50"
            >
              The Edit
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-3xl md:text-4xl lg:text-5xl font-light text-cream"
            >
              Join our inner circle
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-cream/60 text-sm max-w-md mx-auto"
            >
              Be the first to receive exclusive access to new collections, private sales, and curated editorial content.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 h-12"
                />
              </div>
              <Button type="submit" variant="accent" className="h-12 px-8">
                Subscribe
              </Button>
            </motion.form>
          </div>
        </Container>
      </div>

      {/* Main Footer */}
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-[0.3em]">
                LUXE<span className="text-accent"> </span>MART
              </span>
            </Link>
            <p className="mt-4 text-sm text-cream/50 leading-relaxed max-w-xs">
              {SITE.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Globe, href: '#', label: 'Instagram' },
                { icon: Share2, href: '#', label: 'Twitter' },
                { icon: MessageCircle, href: '#', label: 'Facebook' },
                { icon: Video, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-center justify-center h-10 w-10 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([key, links]) => (
            <div key={key}>
              <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-cream/50 mb-4">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/60 hover:text-cream transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ChevronRight className="h-3 w-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col sm:flex-row items-center justify-between py-6 gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-cream/40">
            <Link href="/privacy" className="hover:text-cream/60 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-cream/60 transition-colors">Terms</Link>
            <Link href="/accessibility" className="hover:text-cream/60 transition-colors">Accessibility</Link>
            <span className="flex items-center gap-1">
              <span>Made with</span>
              <span className="text-accent">&#9829;</span>
              <span>in New York</span>
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
