'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Accordion, AccordionItem } from '@/components/ui/accordion';
import { faqs } from '@/data/products';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function FAQSection() {
  const topFAQs = faqs.slice(0, 5);

  return (
    <Section spacing="lg">
      <Container>
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Questions?
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-light tracking-tight">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Can&apos;t find what you&apos;re looking for? Our concierge team is available 24/7 to assist you.
            </p>
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 mt-6 text-sm font-medium hover:text-accent transition-colors"
            >
              View all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Accordion>
              {topFAQs.map((faq) => (
                <AccordionItem key={faq._id} title={faq.question}>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
