'use client';

import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const reports = [
  { name: 'Monthly Sales Report', type: 'PDF', date: 'Jul 1, 2026', size: '2.4 MB' },
  { name: 'Customer Acquisition', type: 'CSV', date: 'Jul 1, 2026', size: '1.1 MB' },
  { name: 'Inventory Overview', type: 'PDF', date: 'Jun 30, 2026', size: '3.7 MB' },
  { name: 'Top Products Q2', type: 'XLSX', date: 'Jun 30, 2026', size: '856 KB' },
  { name: 'Revenue Analytics', type: 'PDF', date: 'Jun 25, 2026', size: '4.2 MB' },
];

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-light">Reports</h1><p className="text-sm text-muted-foreground mt-1">{reports.length} reports</p></div>
        <Button className="gap-2"><FileText className="h-4 w-4" /> Generate Report</Button>
      </div>
      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Type</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Date</th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground hidden md:table-cell">Size</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.name} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 text-sm font-medium">{r.name}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground hidden sm:table-cell">{r.type}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{r.date}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{r.size}</td>
                <td className="px-4 py-3"><button className="p-1.5 rounded-lg hover:bg-muted transition-colors"><Download className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
