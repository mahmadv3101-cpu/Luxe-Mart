'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Accordion, AccordionItem } from '@/components/ui/accordion';
import { faqs } from '@/data/products';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [...new Set(faqs.map((f) => f.category))];

export default function FAQPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'FAQs' }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">Frequently asked questions</h1>
          <p className="mt-3 text-muted-foreground max-w-lg">
            Everything you need to know about shopping at LUXE MART. Can&apos;t find what you&apos;re looking for? Our concierge team is here to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8 mt-12">
          <div className="lg:col-span-1 space-y-2">
            {categories.map((cat) => (
              <a key={cat} href={`#${cat.toLowerCase().replace(/\s+/g, '-')}`} className="block px-4 py-2.5 rounded-lg text-sm hover:bg-muted transition-colors">
                {cat}
              </a>
            ))}
          </div>
          <div className="lg:col-span-3">
            {categories.map((cat) => (
              <div key={cat} id={cat.toLowerCase().replace(/\s+/g, '-')} className="mb-10">
                <h2 className="text-xl font-medium mb-4">{cat}</h2>
                <Accordion>
                  {faqs.filter((f) => f.category === cat).map((faq) => (
                    <AccordionItem key={faq._id} title={faq.question}>
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-muted/50 border border-border text-center">
          <h2 className="text-2xl font-light">Still have questions?</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Our concierge team is available 24/7 to assist you with any inquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-6 justify-center">
            <Link href="/contact"><Button variant="accent" className="gap-2">Contact Us <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link href="mailto:concierge@luxemart.com"><Button variant="outline">Email concierge@luxemart.com</Button></Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
