'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const stats = [
  { value: '50+', label: 'Years of Heritage' },
  { value: '200+', label: 'Luxury Brands' },
  { value: '1M+', label: 'Happy Clients' },
  { value: '99%', label: 'Satisfaction Rate' },
];

const values = [
  { title: 'Craftsmanship', description: 'Every piece is meticulously examined and authenticated by our team of experts.' },
  { title: 'Sustainability', description: 'We are committed to sustainable luxury, with carbon-neutral shipping and eco-conscious packaging.' },
  { title: 'Exclusivity', description: 'Access limited-edition pieces and private collections not available elsewhere.' },
  { title: 'Service', description: 'Personal shopping assistants, 24/7 concierge, and complimentary styling consultations.' },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'About' }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">About LUXE MART</h1>
          <p className="mt-3 text-muted-foreground max-w-2xl text-sm leading-relaxed">
            For over five decades, LUXE MART has been the destination for those who seek the extraordinary. 
            Founded in 1972 in Milan, we have grown from a single boutique into a global authority in luxury retail, 
            curating the finest collections from the worlds most prestigious fashion houses.
          </p>
        </motion.div>
      </Container>

      <Section spacing="md" className="bg-muted/30">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-6">
                <p className="text-3xl md:text-4xl font-light text-accent">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80" alt="LUXE MART boutique" fill className="object-cover" sizes="50vw" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-light">Our heritage</h2>
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                Founded by Alessandro Martini, LUXE MART began as a small atelier in Milans fashion district. 
                Our founders vision was simple: to bring the finest craftsmanship from the worlds most 
                renowned designers to discerning clientele who demand nothing but the best.
              </p>
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                Today, LUXE MART partners with over 200 luxury brands across fashion, accessories, 
                jewelry, watches, and fragrances. Our flagship store on Fifth Avenue remains a landmark 
                of luxury shopping, while our digital presence brings the same exceptional experience to 
                clients worldwide.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="md" className="bg-muted/30">
        <Container>
          <h2 className="text-2xl md:text-3xl font-light mb-8 text-center">What we stand for</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-border bg-background">
                <h3 className="font-medium">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
