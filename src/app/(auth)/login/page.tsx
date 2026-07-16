'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Divider } from '@/components/ui/divider';
import { SITE } from '@/lib/constants';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="text-center mb-8">
            <Link href="/" className="text-2xl font-bold tracking-[0.3em]">
              LUXE<span className="text-accent"> </span>MART
            </Link>
            <h1 className="text-2xl font-light mt-6">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <Input label="Email" type="email" placeholder="your@email.com" />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                rightIcon={
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="focus:outline-none">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-foreground rounded" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-muted-foreground hover:text-foreground underline underline-offset-4">
                Forgot password?
              </Link>
            </div>
            <Button fullWidth size="lg" type="submit" className="gap-2">
              Sign In <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <Divider label="New here?" className="my-6" />

          <Link href="/register">
            <Button fullWidth variant="outline" size="lg">
              Create Account
            </Button>
          </Link>

          <p className="text-xs text-muted-foreground text-center mt-6">
            By signing in, you agree to our{' '}
            <Link href="/terms" className="underline underline-offset-4 hover:text-foreground">Terms of Service</Link>
            {' '}and{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy Policy</Link>
          </p>
        </motion.div>
      </Container>
    </div>
  );
}
