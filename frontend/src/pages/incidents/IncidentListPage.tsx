import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, AlertOctagon } from 'lucide-react';

export const IncidentListPage: React.FC = () => {
  const incidents = [
    { id: '1', num: 'INC-10291', type: 'VEHICLE_DAMAGE', severity: 'MEDIUM', entity: 'TRK-104', date: '2026-08-20', status: 'INVESTIGATING' },
    { id: '2', num: 'INC-10292', type: 'DELIVERY_DISPUTE', severity: 'LOW', entity: 'ORD-8921', date: '2026-08-25', status: 'RESOLVED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Incident &amp; Safety Investigations</h1>
          <p className="text-sm text-slate-500 mt-1">Record accidents, vehicle damage, cargo discrepancies, and corrective actions.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Report Incident</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Incident #</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Severity</th>
              <th className="px-4 py-3 font-semibold">Involved Asset</th>
              <th className="px-4 py-3 font-semibold">Incident Date</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {incidents.map((i) => (
              <tr key={i.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{i.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{i.type}</td>
                <td className="px-4 py-3">
                  <Badge variant={i.severity === 'HIGH' ? 'danger' : 'warning'}>{i.severity}</Badge>
                </td>
                <td className="px-4 py-3 text-slate-600">{i.entity}</td>
                <td className="px-4 py-3 text-slate-500">{i.date}</td>
                <td className="px-4 py-3"><Badge variant="info">{i.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
