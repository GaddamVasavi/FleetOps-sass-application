import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Play } from 'lucide-react';

export const TripListPage: React.FC = () => {
  const trips = [
    { id: '1', number: 'TRP-50192', driver: 'Marcus Vance', vehicle: 'NY-8492-TX', distance: '340 km', status: 'IN_PROGRESS' },
    { id: '2', number: 'TRP-50193', driver: 'Elena Rostova', vehicle: 'CA-1029-VN', distance: '120 km', status: 'PLANNED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Trip Management</h1>
          <p className="text-sm text-slate-500 mt-1">Plan trips, track stop milestones, and verify actual route mileage.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Plan New Trip</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Trip ID</th>
              <th className="px-4 py-3 font-semibold">Assigned Driver</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Planned Distance</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {trips.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{t.number}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{t.driver}</td>
                <td className="px-4 py-3 text-slate-500">{t.vehicle}</td>
                <td className="px-4 py-3 text-slate-700 font-medium">{t.distance}</td>
                <td className="px-4 py-3"><Badge variant={t.status === 'IN_PROGRESS' ? 'info' : 'neutral'}>{t.status}</Badge></td>
                <td className="px-4 py-3 text-right">
                  {t.status === 'PLANNED' && (
                    <Button size="sm" variant="secondary" leftIcon={<Play className="w-3.5 h-3.5" />}>Start</Button>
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
