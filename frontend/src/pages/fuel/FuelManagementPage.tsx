import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatsCard } from '../../components/ui/StatsCard';
import { Fuel, AlertTriangle, Plus, DollarSign, TrendingDown } from 'lucide-react';

export const FuelManagementPage: React.FC = () => {
  const transactions = [
    { id: '1', vehicle: 'TRK-101', driver: 'Marcus Vance', liters: '320.0 L', cost: '$416.00', odo: '142,500 km', anomaly: false },
    { id: '2', vehicle: 'TRK-104', driver: 'Jake Ryan', liters: '720.0 L', cost: '$936.00', odo: '98,200 km', anomaly: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fuel Management &amp; Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor fuel consumption rates, station expenses, and tank anomaly detection.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Log Fuel Transaction</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Total Fuel Spent" value="$28,450" icon={<DollarSign className="w-5 h-5" />} change="3.2%" isPositive subtext="vs last month" />
        <StatsCard title="Avg Fleet Efficiency" value="8.4 km/L" icon={<Fuel className="w-5 h-5" />} isPositive subtext="target: 8.0" />
        <StatsCard title="Fuel Consumed" value="21,890 L" icon={<TrendingDown className="w-5 h-5" />} subtext="this month" />
        <StatsCard title="Detected Anomalies" value="1" icon={<AlertTriangle className="w-5 h-5" />} subtext="Requires audit" />
      </div>

      <Card title="Recent Fuel Fill-ups">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Driver</th>
              <th className="px-4 py-3 font-semibold">Volume</th>
              <th className="px-4 py-3 font-semibold">Total Cost</th>
              <th className="px-4 py-3 font-semibold">Odometer</th>
              <th className="px-4 py-3 font-semibold">Anomaly Flag</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{t.vehicle}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{t.driver}</td>
                <td className="px-4 py-3 text-slate-700">{t.liters}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">{t.cost}</td>
                <td className="px-4 py-3 text-slate-500">{t.odo}</td>
                <td className="px-4 py-3">
                  <Badge variant={t.anomaly ? 'danger' : 'success'}>
                    {t.anomaly ? 'ABNORMAL VOLUME' : 'VERIFIED'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
