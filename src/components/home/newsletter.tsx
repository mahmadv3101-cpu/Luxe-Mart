'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  if (subscribed) {
    return (
      <Section spacing="md" className="bg-accent/5">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-accent/20 mb-6">
              <Check className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-2xl font-light">You&apos;re on the list</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Welcome to the inner circle. Expect exclusive access to new collections and private sales.
            </p>
          </motion.div>
        </Container>
      </Section>
    );
  }

  return (
    <Section spacing="md" className="bg-accent/5">
      <Container>
        <div className="max-w-xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.25em] text-accent"
          >
            Stay Connected
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-3xl md:text-4xl font-light"
          >
            Receive exclusive updates
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm text-muted-foreground"
          >
            Be the first to discover new collections, private sales, and curated editorial content.
          </motion.p>
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="flex-1">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
              />
            </div>
            <Button type="submit" variant="accent" className="gap-2 h-12">
              Subscribe <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.form>
        </div>
      </Container>
    </Section>
  );
}
