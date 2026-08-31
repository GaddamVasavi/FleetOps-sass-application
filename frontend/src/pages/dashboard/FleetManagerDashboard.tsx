import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { Truck, Wrench, Fuel, ShieldCheck } from 'lucide-react';

export const FleetManagerDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Fleet Operations Command</h1>
        <p className="text-sm text-slate-500 mt-1">Vehicle health, preventive maintenance schedules, and asset utilization.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Total Fleet Assets" value="48" icon={<Truck className="w-5 h-5" />} subtext="36 active, 4 service" />
        <StatsCard title="Scheduled Maintenance" value="3" icon={<Wrench className="w-5 h-5" />} subtext="Due this week" />
        <StatsCard title="Fleet Fuel Economy" value="8.6 km/L" icon={<Fuel className="w-5 h-5" />} isPositive subtext="Above 8.0 target" />
        <StatsCard title="Asset Compliance" value="100%" icon={<ShieldCheck className="w-5 h-5" />} isPositive subtext="0 overdue inspections" />
      </div>
    </div>
  );
};
