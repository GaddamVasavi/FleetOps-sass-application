import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Package } from 'lucide-react';

export const ShipmentListPage: React.FC = () => {
  const shipments = [
    { id: '1', tracking: 'TRK-9812401', origin: 'Newark Hub', destination: 'Boston Warehouse', weight: '2,400 kg', status: 'IN_TRANSIT' },
    { id: '2', tracking: 'TRK-9812402', origin: 'Dallas Hub', destination: 'Houston Terminal', weight: '1,100 kg', status: 'READY' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Shipments &amp; Consignments</h1>
          <p className="text-sm text-slate-500 mt-1">Track packages, barcode waybills, and proof of delivery milestones.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>New Shipment</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Tracking #</th>
              <th className="px-4 py-3 font-semibold">Origin</th>
              <th className="px-4 py-3 font-semibold">Destination</th>
              <th className="px-4 py-3 font-semibold">Weight</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {shipments.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-semibold text-blue-600 flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-slate-400" /> {s.tracking}
                </td>
                <td className="px-4 py-3 text-slate-600">{s.origin}</td>
                <td className="px-4 py-3 text-slate-600">{s.destination}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{s.weight}</td>
                <td className="px-4 py-3"><Badge variant={s.status === 'IN_TRANSIT' ? 'info' : 'success'}>{s.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
