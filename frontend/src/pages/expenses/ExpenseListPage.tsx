import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Check, X } from 'lucide-react';

export const ExpenseListPage: React.FC = () => {
  const expenses = [
    { id: '1', num: 'EXP-8891', driver: 'Marcus Vance', type: 'TOLL', amount: '$45.50', status: 'PENDING' },
    { id: '2', num: 'EXP-8892', driver: 'Elena Rostova', type: 'LODGING', amount: '$120.00', status: 'APPROVED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Driver &amp; Trip Expenses</h1>
          <p className="text-sm text-slate-500 mt-1">Submit travel expenses, receipts, tolls, and manage finance approval queues.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Submit Expense</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Expense #</th>
              <th className="px-4 py-3 font-semibold">Driver</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Approval Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.map((e) => (
              <tr key={e.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{e.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{e.driver}</td>
                <td className="px-4 py-3"><Badge variant="info">{e.type}</Badge></td>
                <td className="px-4 py-3 font-semibold text-slate-900">{e.amount}</td>
                <td className="px-4 py-3"><Badge variant={e.status === 'APPROVED' ? 'success' : 'warning'}>{e.status}</Badge></td>
                <td className="px-4 py-3 text-right">
                  {e.status === 'PENDING' && (
                    <div className="flex items-center justify-end gap-1">
                      <Button size="sm" variant="secondary" className="text-emerald-700 bg-emerald-50 hover:bg-emerald-100"><Check className="w-3 h-3" /></Button>
                      <Button size="sm" variant="secondary" className="text-red-700 bg-red-50 hover:bg-red-100"><X className="w-3 h-3" /></Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
