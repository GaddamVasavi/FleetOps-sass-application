import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const SupportTicketListPage: React.FC = () => {
  const tickets = [
    { id: '1', num: 'TCK-8819', subject: 'Expedited Delivery SLA Confirmation', cust: 'Apex Manufacturing', priority: 'HIGH', status: 'IN_PROGRESS' },
    { id: '2', num: 'TCK-8820', subject: 'Invoice Itemization Query #INV-001', cust: 'Global Supply Ltd', priority: 'MEDIUM', status: 'OPEN' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Support Desk</h1>
          <p className="text-sm text-slate-500 mt-1">Manage shipper inquiries, delivery exceptions, and SLA escalation policies.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>New Ticket</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Ticket #</th>
              <th className="px-4 py-3 font-semibold">Subject</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Priority</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{t.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{t.subject}</td>
                <td className="px-4 py-3 text-slate-600">{t.cust}</td>
                <td className="px-4 py-3"><Badge variant={t.priority === 'HIGH' ? 'danger' : 'info'}>{t.priority}</Badge></td>
                <td className="px-4 py-3"><Badge variant="warning">{t.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
