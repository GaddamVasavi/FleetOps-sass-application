import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { TrendingUp, BarChart3, ShieldCheck, DollarSign, Activity } from 'lucide-react';

export const EnterpriseAnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Executive &amp; Operational Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Cross-domain telemetry, fleet profitability, delivery SLA performance, and safety KPIs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Operating Revenue" value="$184,500" icon={<DollarSign className="w-5 h-5" />} change="12.4%" isPositive subtext="this month" />
        <StatsCard title="On-Time Delivery" value="96.2%" icon={<TrendingUp className="w-5 h-5" />} isPositive subtext="SLA 95.0%" />
        <StatsCard title="Fleet Utilization" value="88.4%" icon={<Activity className="w-5 h-5" />} isPositive subtext="Active duty" />
        <StatsCard title="Avg Driver Safety" value="98.2 / 100" icon={<ShieldCheck className="w-5 h-5" />} isPositive subtext="0 criticals" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Monthly Freight Revenue vs Operating Cost">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center text-slate-400">
              <BarChart3 className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-xs font-semibold text-slate-700">Financial Performance Matrix</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Net Operational Margin: +49.9%</p>
            </div>
          </div>
        </Card>

        <Card title="Route Delivery Velocity &amp; Turnaround Times">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center text-slate-400">
              <Activity className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
              <p className="text-xs font-semibold text-slate-700">Dispatch Turnaround SLA</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Average Stop Duration: 14.2 minutes</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
