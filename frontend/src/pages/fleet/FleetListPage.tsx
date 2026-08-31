import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const FleetListPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fleet Operations</h1>
          <p className="text-sm text-slate-500 mt-1">Organize assets into regional, long-haul, and express fleets.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Fleet</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card title="North Region Fleet" subtitle="Code: FLT-NORTH">
          <p className="text-xs text-slate-600 mb-3">Primary interstate heavy transport and delivery fleet.</p>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Vehicles: 24</span>
            <Badge variant="success">ACTIVE</Badge>
          </div>
        </Card>
        <Card title="Metro Express" subtitle="Code: FLT-METRO">
          <p className="text-xs text-slate-600 mb-3">Urban last-mile parcel distribution and courier routes.</p>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Vehicles: 18</span>
            <Badge variant="success">ACTIVE</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
};
