import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatsCard } from '../../components/ui/StatsCard';
import { Clock, Send, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const DispatchCockpitPage: React.FC = () => {
  const pendingOrders = [
    { id: '1', number: 'ORD-8921', customer: 'Apex Manufacturing', destination: 'Chicago, IL', priority: 'HIGH' },
    { id: '2', number: 'ORD-8922', customer: 'Global Supply', destination: 'Detroit, MI', priority: 'MEDIUM' },
  ];

  const availableDrivers = [
    { id: '1', name: 'Marcus Vance', vehicle: 'Freightliner (TRK-101)', status: 'READY' },
    { id: '2', name: 'Elena Rostova', vehicle: 'Volvo VNL (TRK-103)', status: 'READY' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dispatcher Command Cockpit</h1>
          <p className="text-sm text-slate-500 mt-1">Assign pending shipments, optimize routes, and manage driver dispatch queues.</p>
        </div>
        <Button leftIcon={<Send className="w-4 h-4" />}>Auto-Assign Queues</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Unassigned Orders" value="12" icon={<Clock className="w-5 h-5" />} subtext="Ready for dispatch" />
        <StatsCard title="Available Drivers" value="16" icon={<CheckCircle2 className="w-5 h-5" />} isPositive subtext="In good standing" />
        <StatsCard title="Trips In Progress" value="18" icon={<Send className="w-5 h-5" />} subtext="Active across routes" />
        <StatsCard title="Potential Delays" value="2" icon={<AlertTriangle className="w-5 h-5" />} subtext="Weather alerts" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Unassigned Orders Queue">
          <div className="divide-y divide-slate-100">
            {pendingOrders.map((o) => (
              <div key={o.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 text-sm">{o.number}</span>
                    <Badge variant={o.priority === 'HIGH' ? 'danger' : 'info'}>{o.priority}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{o.customer} ? {o.destination}</p>
                </div>
                <Button size="sm" variant="outline">Assign</Button>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Available Driver Fleet">
          <div className="divide-y divide-slate-100">
            {availableDrivers.map((d) => (
              <div key={d.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{d.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{d.vehicle}</p>
                </div>
                <Badge variant="success">{d.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
