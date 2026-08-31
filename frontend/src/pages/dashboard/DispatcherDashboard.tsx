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
