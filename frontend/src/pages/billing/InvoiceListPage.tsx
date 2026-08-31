import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Download } from 'lucide-react';

export const InvoiceListPage: React.FC = () => {
  const invoices = [
    { id: '1', num: 'INV-2026-001', customer: 'Apex Manufacturing', total: '$14,500.00', balance: '$0.00', status: 'PAID' },
    { id: '2', num: 'INV-2026-002', customer: 'Global Supply Ltd', total: '$8,200.00', balance: '$8,200.00', status: 'ISSUED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing &amp; Invoices</h1>
          <p className="text-sm text-slate-500 mt-1">Generate customer logistics invoices, manage payment reconciliations and balances.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Generate Invoice</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Invoice #</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Total Amount</th>
              <th className="px-4 py-3 font-semibold">Remaining Balance</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{inv.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{inv.customer}</td>
                <td className="px-4 py-3 font-bold text-slate-900">{inv.total}</td>
                <td className="px-4 py-3 text-slate-600 font-semibold">{inv.balance}</td>
                <td className="px-4 py-3"><Badge variant={inv.status === 'PAID' ? 'success' : 'warning'}>{inv.status}</Badge></td>
                <td className="px-4 py-3 text-right">
                  <Button size="sm" variant="ghost" leftIcon={<Download className="w-3.5 h-3.5" />}>PDF</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
