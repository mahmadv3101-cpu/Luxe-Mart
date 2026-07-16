import { HeroSection } from '@/components/home/hero';
import { FeaturedCollections } from '@/components/home/featured-collections';
import { TrendingProducts } from '@/components/home/trending-products';
import { LuxuryBanner } from '@/components/home/luxury-banner';
import { FeaturedBrands } from '@/components/home/brands';
import { TestimonialsSection } from '@/components/home/testimonials';
import { InstagramGallery } from '@/components/home/instagram-gallery';
import { BenefitsSection } from '@/components/home/benefits';
import { NewsletterSection } from '@/components/home/newsletter';
import { FAQSection } from '@/components/home/faq-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <TrendingProducts />
      <LuxuryBanner />
      <FeaturedBrands />
      <TestimonialsSection />
      <BenefitsSection />
      <InstagramGallery />
      <NewsletterSection />
      <FAQSection />
    </>
  );
}
