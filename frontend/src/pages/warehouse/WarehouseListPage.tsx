import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Warehouse as WhIcon } from 'lucide-react';

export const WarehouseListPage: React.FC = () => {
  const warehouses = [
    { id: '1', code: 'WH-EAST-01', name: 'Newark Distribution Center', city: 'Newark, NJ', cap: '12,000 sqm', status: 'ACTIVE' },
    { id: '2', code: 'WH-MIDWEST-02', name: 'Chicago Logistics Park', city: 'Chicago, IL', cap: '25,000 sqm', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Warehouses &amp; Facilities</h1>
          <p className="text-sm text-slate-500 mt-1">Manage fulfillment depots, storage locations, and receiving docks.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Warehouse</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {warehouses.map((w) => (
          <Card key={w.id} title={w.name} subtitle={w.code}>
            <div className="space-y-2 text-xs text-slate-600 mb-4">
              <p><span className="font-semibold text-slate-700">Location:</span> {w.city}</p>
              <p><span className="font-semibold text-slate-700">Capacity:</span> {w.cap}</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <Badge variant="success">{w.status}</Badge>
              <Button size="sm" variant="outline">View Storage Bins</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
