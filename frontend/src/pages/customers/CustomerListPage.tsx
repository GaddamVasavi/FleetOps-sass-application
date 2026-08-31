import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const CustomerListPage: React.FC = () => {
  const customers = [
    { id: '1', name: 'Apex Manufacturing', acc: 'CUST-0091', email: 'logistics@apex.com', balance: '$0.00', status: 'ACTIVE' },
    { id: '2', name: 'Global Supply Ltd', acc: 'CUST-0092', email: 'dispatch@globalsupply.com', balance: '$12,450.00', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Directory</h1>
          <p className="text-sm text-slate-500 mt-1">Manage shipper accounts, delivery contracts, and credit terms.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Customer</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Account #</th>
              <th className="px-4 py-3 font-semibold">Company Name</th>
              <th className="px-4 py-3 font-semibold">Billing Email</th>
              <th className="px-4 py-3 font-semibold">Outstanding</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{c.acc}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{c.name}</td>
                <td className="px-4 py-3 text-slate-500">{c.email}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{c.balance}</td>
                <td className="px-4 py-3"><Badge variant="success">{c.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
