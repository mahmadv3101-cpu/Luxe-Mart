'use client';

import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories } from '@/data/products';

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">{categories.length} categories</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Category</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat._id} className="p-4 rounded-2xl border border-border hover:shadow-sm transition-all">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-3">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-medium text-sm">{cat.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{cat.description}</p>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
              <button className="p-1.5 rounded-lg hover:bg-muted transition-colors"><Edit className="h-3.5 w-3.5" /></button>
              <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
              <span className="text-[10px] font-medium ml-auto px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30">Active</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
