import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Wand2 } from 'lucide-react';

export const RouteListPage: React.FC = () => {
  const routes = [
    { id: '1', name: 'NYC to Philadelphia Express', code: 'RT-NY-PHL', origin: 'New York, NY', destination: 'Philadelphia, PA', stops: 3, dist: '154 km', optimized: true },
    { id: '2', name: 'Midwest Freight Corridor', code: 'RT-CHI-DET', origin: 'Chicago, IL', destination: 'Detroit, MI', stops: 5, dist: '455 km', optimized: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Route Planning &amp; Optimization</h1>
          <p className="text-sm text-slate-500 mt-1">Multi-stop route sequences with waypoint optimization and ETA estimators.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Route</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {routes.map((r) => (
          <Card key={r.id} title={r.name} subtitle={r.code}>
            <div className="space-y-2 text-xs text-slate-600 mb-4">
              <p><span className="font-semibold text-slate-700">Origin:</span> {r.origin}</p>
              <p><span className="font-semibold text-slate-700">Destination:</span> {r.destination}</p>
              <p><span className="font-semibold text-slate-700">Total Distance:</span> {r.dist} ({r.stops} intermediate stops)</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <Badge variant={r.optimized ? 'success' : 'warning'}>
                {r.optimized ? 'OPTIMIZED ROUTE' : 'STANDARD SEQUENCE'}
              </Badge>
              {!r.optimized && (
                <Button size="sm" variant="outline" leftIcon={<Wand2 className="w-3.5 h-3.5" />}>Optimize</Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
