import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const InventoryListPage: React.FC = () => {
  const products = [
    { id: '1', sku: 'SKU-PAL-001', name: 'Industrial Euro Pallets (Oak)', onHand: 420, reserved: 40, available: 380, reorder: 50 },
    { id: '2', sku: 'SKU-STR-042', name: 'Heavy Duty Ratchet Straps 5T', onHand: 15, reserved: 0, available: 15, reorder: 30 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory &amp; SKU Catalog</h1>
          <p className="text-sm text-slate-500 mt-1">Track stock levels across warehouses with automated reorder alerts.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Product</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">SKU</th>
              <th className="px-4 py-3 font-semibold">Item Name</th>
              <th className="px-4 py-3 font-semibold">On Hand</th>
              <th className="px-4 py-3 font-semibold">Available</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{p.sku}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{p.name}</td>
                <td className="px-4 py-3 text-slate-700 font-semibold">{p.onHand}</td>
                <td className="px-4 py-3 text-slate-700 font-bold">{p.available}</td>
                <td className="px-4 py-3">
                  <Badge variant={p.available <= p.reorder ? 'danger' : 'success'}>
                    {p.available <= p.reorder ? 'LOW STOCK' : 'OPTIMAL'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
