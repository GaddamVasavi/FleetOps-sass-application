import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Wrench, Plus, Clock } from 'lucide-react';

export const MaintenanceDashboardPage: React.FC = () => {
  const workOrders = [
    { id: '1', num: 'WO-1092', vehicle: 'TRK-101', type: 'PREVENTIVE', cost: '$450.00', status: 'IN_PROGRESS' },
    { id: '2', num: 'WO-1093', vehicle: 'TRK-104', type: 'CORRECTIVE', cost: '$1,200.00', status: 'OPEN' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Maintenance &amp; Work Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Preventive maintenance schedules, repair work orders, and vehicle downtime.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Work Order</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Work Order #</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Estimated Cost</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {workOrders.map((w) => (
              <tr key={w.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{w.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{w.vehicle}</td>
                <td className="px-4 py-3"><Badge variant="info">{w.type}</Badge></td>
                <td className="px-4 py-3 font-semibold text-slate-900">{w.cost}</td>
                <td className="px-4 py-3"><Badge variant={w.status === 'IN_PROGRESS' ? 'warning' : 'neutral'}>{w.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
