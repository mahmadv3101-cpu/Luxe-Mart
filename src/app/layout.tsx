import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import { ThemeProvider } from '@/providers/theme-provider';
import { QueryProvider } from '@/providers/query-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { SearchOverlay } from '@/components/layout/search-overlay';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { QuickViewModal } from '@/components/product/quick-view';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LUXE MART | The Art of Luxury',
  description: 'Discover an extraordinary world of curated luxury. From handcrafted timepieces to bespoke fashion, LUXE MART brings you the finest craftsmanship from around the globe.',
  keywords: ['luxury', 'fashion', 'watches', 'jewelry', 'accessories', 'designer', 'premium'],
  authors: [{ name: 'LUXE MART' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'LUXE MART',
    title: 'LUXE MART | The Art of Luxury',
    description: 'Discover an extraordinary world of curated luxury.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <SearchOverlay />
            <CartDrawer />
            <QuickViewModal />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
