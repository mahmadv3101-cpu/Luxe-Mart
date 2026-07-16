'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, Shield, Lock } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Divider } from '@/components/ui/divider';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { SITE } from '@/lib/constants';

const shippingMethods = [
  { label: 'Standard Shipping (3-5 business days)', value: 'standard' },
  { label: 'Express Shipping (1-2 business days) — $25', value: 'express' },
  { label: 'Overnight Shipping (Next business day) — $50', value: 'overnight' },
];

const countryOptions = [
  { label: 'United States', value: 'US' },
  { label: 'Canada', value: 'CA' },
  { label: 'United Kingdom', value: 'GB' },
  { label: 'France', value: 'FR' },
  { label: 'Germany', value: 'DE' },
  { label: 'Italy', value: 'IT' },
  { label: 'Japan', value: 'JP' },
  { label: 'China', value: 'CN' },
  { label: 'United Arab Emirates', value: 'AE' },
];

export default function CheckoutPage() {
  const { items, subtotal } = useCartStore();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [shippingMethod, setShippingMethod] = useState('standard');

  const shippingCost = shippingMethod === 'express' ? 25 : shippingMethod === 'overnight' ? 50 : 0;
  const estimatedTax = subtotal * 0.08875;
  const total = subtotal + shippingCost + estimatedTax;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center">
        <Container>
          <h1 className="text-2xl font-medium">Your cart is empty</h1>
          <Link href="/products"><Button className="mt-6">Shop Now</Button></Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <Container>
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-3">
            <Link href="/cart" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
              <ChevronLeft className="h-4 w-4" /> Back to cart
            </Link>

            {/* Steps */}
            <div className="flex items-center gap-4 mb-8">
              {['shipping', 'payment', 'review'].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <span className={`flex items-center justify-center h-8 w-8 rounded-full text-xs font-medium ${
                    step === s ? 'bg-foreground text-background' : 
                    ['shipping', 'payment'].indexOf(step) > i ? 'bg-emerald-500 text-white' : 'bg-muted text-muted-foreground'
                  }`}>
                    {['shipping', 'payment', 'review'].indexOf(step) > i ? '✓' : i + 1}
                  </span>
                  <span className={`text-xs font-medium uppercase tracking-wider hidden sm:block ${
                    step === s ? 'text-foreground' : 'text-muted-foreground'
                  }`}>{s}</span>
                </div>
              ))}
            </div>

            {/* Shipping Step */}
            {step === 'shipping' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <h2 className="text-xl font-medium">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="First Name" placeholder="John" />
                  <Input label="Last Name" placeholder="Doe" />
                </div>
                <Input label="Email" type="email" placeholder="john@example.com" />
                <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
                <Input label="Address" placeholder="123 Luxury Avenue" />
                <Input label="Apartment, suite, etc. (optional)" />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="City" placeholder="New York" />
                  <Select label="Country" options={countryOptions} placeholder="Select country" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="State" placeholder="NY" />
                  <Input label="ZIP Code" placeholder="10001" />
                </div>

                <Divider />

                <div>
                  <h3 className="text-sm font-medium mb-3">Shipping Method</h3>
                  <div className="space-y-3">
                    {shippingMethods.map((method) => (
                      <label key={method.value} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                        shippingMethod === method.value ? 'border-foreground bg-muted/50' : 'border-border hover:border-foreground/50'
                      }`}>
                        <input type="radio" name="shipping" value={method.value} checked={shippingMethod === method.value} onChange={(e) => setShippingMethod(e.target.value)} className="accent-foreground" />
                        <span className="text-sm">{method.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button size="lg" onClick={() => setStep('payment')} className="mt-4">Continue to Payment</Button>
              </motion.div>
            )}

            {/* Payment Step */}
            {step === 'payment' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <h2 className="text-xl font-medium">Payment</h2>
                <p className="text-sm text-muted-foreground">All transactions are secure and encrypted.</p>
                
                <div className="p-4 rounded-xl border border-border space-y-4">
                  <p className="text-xs font-medium uppercase tracking-wider">Card Details</p>
                  <Input placeholder="Card number" leftIcon={<Lock className="h-4 w-4" />} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="MM/YY" />
                    <Input placeholder="CVC" />
                  </div>
                  <Input label="Cardholder name" placeholder="John Doe" />
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4" /> Secured by Stripe. Your information is protected by 256-bit SSL encryption.
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="lg" onClick={() => setStep('shipping')}>Back</Button>
                  <Button size="lg" onClick={() => setStep('review')}>Review Order</Button>
                </div>
              </motion.div>
            )}

            {/* Review Step */}
            {step === 'review' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <h2 className="text-xl font-medium">Review your order</h2>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.product._id} className="flex gap-3 p-3 rounded-xl bg-muted/50">
                      <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div className="flex-1 text-sm">
                        <p className="font-medium">{item.product.name}</p>
                        <p className="text-muted-foreground text-xs">Qty: {item.quantity}</p>
                        {item.size && <p className="text-muted-foreground text-xs">Size: {item.size}</p>}
                      </div>
                      <p className="text-sm font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="lg" onClick={() => setStep('payment')}>Back</Button>
                  <Link href="/checkout/success">
                    <Button size="lg">Place Order — {formatPrice(total)}</Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 p-6 rounded-2xl border border-border bg-card">
              <h3 className="text-sm font-medium uppercase tracking-wider mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                {items.map((item) => (
                  <div key={item.product._id} className="flex justify-between">
                    <span className="text-muted-foreground truncate max-w-[200px]">{item.product.name} x{item.quantity}</span>
                    <span>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Divider className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shippingCost === 0 ? <span className="text-emerald-600">Free</span> : formatPrice(shippingCost)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Estimated Tax</span><span>{formatPrice(estimatedTax)}</span></div>
              </div>
              <Divider className="my-4" />
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
