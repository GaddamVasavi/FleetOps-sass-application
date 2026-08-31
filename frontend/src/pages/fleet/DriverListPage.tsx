import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const DriverListPage: React.FC = () => {
  const drivers = [
    { id: '1', name: 'Marcus Vance', code: 'DRV-001', license: 'CDL-A-98124', score: 98, status: 'AVAILABLE' },
    { id: '2', name: 'Elena Rostova', code: 'DRV-002', license: 'CDL-A-44391', score: 100, status: 'ON_TRIP' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Driver Roster</h1>
          <p className="text-sm text-slate-500 mt-1">Manage certified drivers, license expirations, and safety indexes.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Driver</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Driver</th>
              <th className="px-4 py-3 font-semibold">Code</th>
              <th className="px-4 py-3 font-semibold">License</th>
              <th className="px-4 py-3 font-semibold">Safety Score</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {drivers.map((d) => (
              <tr key={d.id}>
                <td className="px-4 py-3 font-medium text-slate-800">{d.name}</td>
                <td className="px-4 py-3 text-slate-500">{d.code}</td>
                <td className="px-4 py-3 text-slate-500">{d.license}</td>
                <td className="px-4 py-3 font-bold text-emerald-600">{d.score}/100</td>
                <td className="px-4 py-3"><Badge variant={d.status === 'AVAILABLE' ? 'success' : 'warning'}>{d.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
