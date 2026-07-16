'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SITE } from '@/lib/constants';

export default function ContactPage() {
  return (
    <div className="pt-28 pb-16">
      <Container>
        <Breadcrumb items={[{ label: 'Contact' }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">Contact us</h1>
          <p className="mt-3 text-muted-foreground max-w-lg">Our concierge team is available 24/7 to assist you with any inquiries.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>
              <Input label="Email" type="email" placeholder="john@example.com" />
              <Input label="Subject" placeholder="How can we help?" />
              <Textarea label="Message" placeholder="Tell us more about your inquiry..." />
              <Button size="lg" className="gap-2">Send Message <ArrowRight className="h-4 w-4" /></Button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
            <div className="p-6 rounded-2xl border border-border">
              <h2 className="text-lg font-medium mb-4">Contact information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div><p className="text-sm font-medium">Email</p><p className="text-sm text-muted-foreground">{SITE.email}</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div><p className="text-sm font-medium">Phone</p><p className="text-sm text-muted-foreground">{SITE.phone}</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div><p className="text-sm font-medium">Address</p><p className="text-sm text-muted-foreground">{SITE.address}</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div><p className="text-sm font-medium">Hours</p><p className="text-sm text-muted-foreground">Monday - Saturday: 10AM - 8PM<br />Sunday: 12PM - 6PM</p></div>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-muted/50 border border-border">
              <h2 className="text-lg font-medium">Personal shopping</h2>
              <p className="text-sm text-muted-foreground mt-2">Schedule a complimentary appointment with our personal styling team for a curated shopping experience.</p>
              <Button variant="outline" size="sm" className="mt-4 gap-1">Book Appointment <ArrowRight className="h-3.5 w-3.5" /></Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
