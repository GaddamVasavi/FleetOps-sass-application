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
