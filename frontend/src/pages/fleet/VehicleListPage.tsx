import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const VehicleListPage: React.FC = () => {
  const vehicles = [
    { id: '1', reg: 'NY-8492-TX', type: 'TRUCK', make: 'Freightliner', model: 'Cascadia', year: 2023, status: 'AVAILABLE' },
    { id: '2', reg: 'CA-1029-VN', type: 'VAN', make: 'Mercedes-Benz', model: 'Sprinter', year: 2024, status: 'ON_TRIP' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vehicle Inventory</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor asset specifications, odometers, and service status.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Vehicle</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Plate Number</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Year</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vehicles.map((v) => (
              <tr key={v.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{v.reg}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{v.make} {v.model}</td>
                <td className="px-4 py-3"><Badge variant="info">{v.type}</Badge></td>
                <td className="px-4 py-3 text-slate-500">{v.year}</td>
                <td className="px-4 py-3"><Badge variant={v.status === 'AVAILABLE' ? 'success' : 'warning'}>{v.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
