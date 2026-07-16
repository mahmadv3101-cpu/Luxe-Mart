'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, Eye, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { useCartStore, useWishlistStore, useUIStore } from '@/lib/store';
import { NAV_LINKS, SITE } from '@/lib/constants';
import { Container } from '@/components/ui/container';
import { IconButton } from '@/components/ui/icon-button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const { itemCount } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { isMobileMenuOpen, setMobileMenuOpen, setSearchOpen, setCartOpen } = useUIStore();

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border'
          : 'bg-transparent'
      )}
    >
      {/* Top Bar */}
      <div className="hidden lg:block border-b border-white/10 bg-charcoal-950 text-cream">
        <Container className="flex items-center justify-between py-2">
          <p className="text-[11px] tracking-wider uppercase text-cream/70">
            Complimentary express shipping on orders over $500
          </p>
          <div className="flex items-center gap-6 text-[11px] tracking-wider uppercase text-cream/70">
            <Link href="/store-locations" className="hover:text-cream transition-colors">Store Locations</Link>
            <Link href="/account/orders" className="hover:text-cream transition-colors">Order Status</Link>
            <Link href="/contact" className="hover:text-cream transition-colors">Concierge</Link>
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <Container>
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Logo */}
          <Link href="/" className="relative z-10">
            <span className="text-xl lg:text-2xl font-bold tracking-[0.3em] text-foreground">
              {SITE.name.split(' ')[0]}
              <span className="text-accent"> </span>
              {SITE.name.split(' ')[1]}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.slice(0, 6).map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setActiveMega(link.label)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    'px-3 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors rounded-lg',
                    'hover:text-accent'
                  )}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 lg:gap-2">
            <IconButton
              icon={<Search className="h-4 w-4" />}
              label="Search"
              onClick={() => setSearchOpen(true)}
            />
            <Link href="/wishlist">
              <IconButton
                icon={<Heart className="h-4 w-4" />}
                label="Wishlist"
                badge={wishlistItems.length}
              />
            </Link>
            <IconButton
              icon={<ShoppingBag className="h-4 w-4" />}
              label="Cart"
              badge={itemCount}
              onClick={() => setCartOpen(true)}
            />
            {isMounted && (
              <IconButton
                icon={theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                label="Toggle theme"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              />
            )}
            <Link
              href="/account/dashboard"
              className="hidden lg:inline-flex items-center justify-center h-11 w-11 rounded-full hover:bg-muted transition-colors"
              aria-label="Account"
            >
              <User className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-background overflow-hidden"
          >
            <Container className="py-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-3 text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-muted transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-border">
                <Link href="/account/dashboard" className="block px-3 py-3 text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-muted transition-colors">
                  My Account
                </Link>
                <Link href="/wishlist" className="block px-3 py-3 text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-muted transition-colors">
                  Wishlist
                </Link>
                <Link href="/blog" className="block px-3 py-3 text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-muted transition-colors">
                  The Journal
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
