import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { Truck, Users, MapPin, AlertCircle, ShieldCheck, Activity } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const TenantAdminDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Operations Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back, {user?.fullName || 'Manager'}. Here is your enterprise snapshot.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
            Live Telemetry Online
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard title="Total Vehicles" value="48" icon={<Truck className="w-5 h-5" />} change="4.5%" isPositive subtext="vs last month" />
        <StatsCard title="Active Drivers" value="42" icon={<Users className="w-5 h-5" />} change="2 new" isPositive subtext="all certified" />
        <StatsCard title="Active Trips" value="18" icon={<MapPin className="w-5 h-5" />} change="85%" isPositive subtext="on-time SLA" />
        <StatsCard title="Safety Index" value="98.4%" icon={<ShieldCheck className="w-5 h-5" />} change="0.8%" isPositive subtext="0 incidents" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Live Fleet Status" className="lg:col-span-2">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center text-slate-400">
              <Activity className="w-10 h-10 mx-auto mb-2 text-blue-500 animate-pulse" />
              <p className="text-sm font-medium">Real-Time Vehicle Telemetry Matrix</p>
              <p className="text-xs text-slate-400 mt-1">Simulated GPS stream active on 18 deployed assets</p>
            </div>
          </div>
        </Card>

        <Card title="Operational Alerts">
          <div className="space-y-3">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Preventive Maintenance Due</p>
                <p className="text-amber-700 mt-0.5">Vehicle TRK-104 is at 25,000 km threshold.</p>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">License Expiry Reminder</p>
                <p className="text-blue-700 mt-0.5">Driver Marcus Vance license expires in 28 days.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
