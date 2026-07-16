'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Copy } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.SKU.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">{filteredProducts.length} products</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Product</Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full h-10 pl-9 pr-4 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <select className="h-10 px-3 rounded-lg border border-input bg-background text-sm">
          <option>All Categories</option>
          <option>Ready to Wear</option>
          <option>Accessories</option>
          <option>Footwear</option>
        </select>
        <select className="h-10 px-3 rounded-lg border border-input bg-background text-sm">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Product</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">SKU</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Category</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Price</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Stock</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <motion.tr key={product._id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <Image src={product.images[0]} alt="" fill className="object-cover" sizes="40px" />
                    </div>
                    <span className="text-sm font-medium truncate max-w-[200px]">{product.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground hidden md:table-cell">{product.SKU}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground hidden sm:table-cell">
                  {typeof product.category === 'object' ? product.category.name : ''}
                </td>
                <td className="px-4 py-3 text-sm font-medium">{formatPrice(product.price)}</td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className={cn('text-xs font-medium', product.inventory > 10 ? 'text-emerald-600' : product.inventory > 0 ? 'text-amber-600' : 'text-destructive')}>
                    {product.inventory}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', product.isActive ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-muted text-muted-foreground')}>
                    {product.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-muted transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-muted transition-colors"><Copy className="h-3.5 w-3.5" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
