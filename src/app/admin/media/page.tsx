'use client';

import { Upload, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

const mediaItems = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  url: `https://images.unsplash.com/photo-${[1605100804763, 1441984904996, 1551028719, 1572804013309, 1523170335258, 1541643600914, 1515378791036, 1524592094714, 1553062407, 1566150905458, 1606760227091, 1516257983344][i]}?w=300&q=80`,
  name: `Image ${i + 1}.jpg`,
  size: `${(Math.random() * 5 + 0.5).toFixed(1)} MB`,
}));

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-light">Media Library</h1><p className="text-sm text-muted-foreground mt-1">{mediaItems.length} files</p></div>
        <Button className="gap-2"><Upload className="h-4 w-4" /> Upload</Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {mediaItems.map((item) => (
          <div key={item.id} className="group relative aspect-square rounded-xl overflow-hidden bg-muted border border-border hover:shadow-md transition-all cursor-pointer">
            <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
              <span className="text-cream text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-xs text-cream truncate">{item.name}</p>
              <p className="text-[10px] text-cream/70">{item.size}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
