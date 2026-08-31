import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { Route, Award, Clock, AlertCircle } from 'lucide-react';

export const DriverDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Driver Portal</h1>
        <p className="text-sm text-slate-500 mt-1">Assigned trips, pre-trip inspection logs, and driver safety score.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard title="Assigned Trip" value="TRP-50192" icon={<Route className="w-5 h-5" />} subtext="NYC to Philadelphia (154 km)" />
        <StatsCard title="Safety Score" value="98 / 100" icon={<Award className="w-5 h-5" />} isPositive subtext="Top 5% in fleet" />
        <StatsCard title="Hours of Service (HOS)" value="6.5 / 11 hrs" icon={<Clock className="w-5 h-5" />} subtext="4.5 hrs remaining" />
      </div>
    </div>
  );
};
