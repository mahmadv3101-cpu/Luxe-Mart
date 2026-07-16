'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Mail } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-16">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto text-center">
          <Link href="/" className="text-2xl font-bold tracking-[0.3em]">LUXE<span className="text-accent"> </span>MART</Link>
          {sent ? (
            <div className="mt-12">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-900/20 mb-6">
                <Check className="h-8 w-8 text-emerald-500" />
              </div>
              <h1 className="text-2xl font-light">Check your email</h1>
              <p className="text-sm text-muted-foreground mt-3">We&apos;ve sent a password reset link to {email}</p>
              <Link href="/login"><Button variant="outline" className="mt-6 gap-2"><ArrowLeft className="h-4 w-4" /> Back to Login</Button></Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-light mt-12">Reset your password</h1>
              <p className="text-sm text-muted-foreground mt-2">Enter your email and we&apos;ll send you a reset link.</p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
                <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required />
                <Button fullWidth size="lg" type="submit" className="gap-2">Send Reset Link <ArrowRight className="h-4 w-4" /></Button>
              </form>
              <Link href="/login" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mt-6"><ArrowLeft className="h-4 w-4" /> Back to Login</Link>
            </>
          )}
        </motion.div>
      </Container>
    </div>
  );
}
