const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Role-Specific Enterprise Dashboards
write('frontend/src/pages/dashboard/SuperAdminDashboard.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { Building2, Server, Users, Activity, ShieldAlert, Cpu } from 'lucide-react';

export const SuperAdminDashboard: React.FC = () => {
  const tenants = [
    { id: '1', name: 'Global Logistics Corp', plan: 'ENTERPRISE', vehicles: 48, status: 'ACTIVE', mrr: '$4,500' },
    { id: '2', name: 'Apex Freight Express', plan: 'PROFESSIONAL', vehicles: 24, status: 'ACTIVE', mrr: '$2,200' },
    { id: '3', name: 'Metro Courier Services', plan: 'STARTER', vehicles: 12, status: 'TRIAL', mrr: '$800' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Platform Super-Admin Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Cross-tenant multi-organization infrastructure telemetry &amp; subscriptions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Total Tenants" value="148" icon={<Building2 className="w-5 h-5" />} change="8 new" isPositive subtext="this month" />
        <StatsCard title="Active Subscriptions" value="132" icon={<Server className="w-5 h-5" />} isPositive subtext="98.5% retention" />
        <StatsCard title="Total Monitored Vehicles" value="4,200" icon={<Activity className="w-5 h-5" />} change="12.5%" isPositive subtext="live telemetry" />
        <StatsCard title="Global Platform MRR" value="$128,400" icon={<Cpu className="w-5 h-5" />} change="9.8%" isPositive subtext="Annual: $1.54M" />
      </div>

      <Card title="Tenant Organization Accounts">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Tenant Name</th>
              <th className="px-4 py-3 font-semibold">Plan</th>
              <th className="px-4 py-3 font-semibold">Vehicles</th>
              <th className="px-4 py-3 font-semibold">Monthly MRR</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tenants.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-semibold text-slate-800">{t.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-blue-600">{t.plan}</td>
                <td className="px-4 py-3 text-slate-600 font-medium">{t.vehicles}</td>
                <td className="px-4 py-3 font-bold text-slate-900">{t.mrr}</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 text-emerald-800">{t.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/dashboard/FleetManagerDashboard.tsx', `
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
`);

write('frontend/src/pages/dashboard/DriverDashboard.tsx', `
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
`);

write('frontend/src/pages/dashboard/DispatcherDashboard.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { Send, MapPin, AlertTriangle, Users } from 'lucide-react';

export const DispatcherDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dispatcher Control Center</h1>
        <p className="text-sm text-slate-500 mt-1">Live consignment tracking, stop sequencing, and delivery exceptions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Active Trips" value="18" icon={<Send className="w-5 h-5" />} isPositive subtext="All on schedule" />
        <StatsCard title="Pending Shipments" value="24" icon={<MapPin className="w-5 h-5" />} subtext="Awaiting carrier assignment" />
        <StatsCard title="Standby Drivers" value="8" icon={<Users className="w-5 h-5" />} isPositive subtext="Ready for dispatch" />
        <StatsCard title="Critical Alerts" value="0" icon={<AlertTriangle className="w-5 h-5" />} isPositive subtext="Smooth operations" />
      </div>
    </div>
  );
};
`);

// 2. Comprehensive Charting & Analytics Components
write('frontend/src/components/charts/FleetUtilizationChart.tsx', `
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const mockData = [
  { time: '06:00', active: 12, idle: 36 },
  { time: '09:00', active: 38, idle: 10 },
  { time: '12:00', active: 44, idle: 4 },
  { time: '15:00', active: 42, idle: 6 },
  { time: '18:00', active: 28, idle: 20 },
  { time: '21:00', active: 16, idle: 32 },
];

export const FleetUtilizationChart: React.FC = () => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} />
          <Tooltip />
          <Area type="monotone" dataKey="active" stroke="#2563eb" fillOpacity={1} fill="url(#activeGrad)" name="Active Vehicles" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
`);

write('frontend/src/components/charts/FinancialCashFlowChart.tsx', `
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

const financialData = [
  { month: 'Mar', revenue: 142000, expenses: 78000 },
  { month: 'Apr', revenue: 156000, expenses: 82000 },
  { month: 'May', revenue: 168000, expenses: 85000 },
  { month: 'Jun', revenue: 174000, expenses: 88000 },
  { month: 'Jul', revenue: 181000, expenses: 91000 },
  { month: 'Aug', revenue: 184500, expenses: 92400 },
];

export const FinancialCashFlowChart: React.FC = () => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={financialData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
          <Bar dataKey="revenue" fill="#2563eb" name="Freight Revenue ($)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" fill="#f43f5e" name="Operating Expenses ($)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
`);

console.log('Enterprise dashboards and chart components generated.');
