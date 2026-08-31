import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const OrderListPage: React.FC = () => {
  const orders = [
    { id: '1', number: 'ORD-10091', customer: 'Global Technologies Inc', total: '$4,250.00', status: 'CONFIRMED' },
    { id: '2', number: 'ORD-10092', customer: 'BioHealth Pharma', total: '$8,900.00', status: 'IN_TRANSIT' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Manage freight booking orders, cargo specifications, and delivery windows.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Order</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Order Number</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Order Value</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{o.number}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{o.customer}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">{o.total}</td>
                <td className="px-4 py-3"><Badge variant="info">{o.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
