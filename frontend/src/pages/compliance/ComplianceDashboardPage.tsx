import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatsCard } from '../../components/ui/StatsCard';
import { ShieldCheck, AlertCircle, Plus, FileCheck, CheckCircle2 } from 'lucide-react';

export const ComplianceDashboardPage: React.FC = () => {
  const records = [
    { id: '1', type: 'DRIVER_LICENSE', entity: 'Marcus Vance', num: 'CDL-A-98124', expiry: '2026-10-15', status: 'VALID' },
    { id: '2', type: 'VEHICLE_INSURANCE', entity: 'TRK-101 (Freightliner)', num: 'POL-902194', expiry: '2026-09-28', status: 'EXPIRING_SOON' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Compliance &amp; Certifications</h1>
          <p className="text-sm text-slate-500 mt-1">Track driver CDLs, medical cards, vehicle registrations, and insurance policies.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Document</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard title="Total Monitored Records" value="142" icon={<FileCheck className="w-5 h-5" />} subtext="Across drivers & vehicles" />
        <StatsCard title="Expiring (Next 30 Days)" value="3" icon={<AlertCircle className="w-5 h-5" />} subtext="Action required" />
        <StatsCard title="Fleet Compliance Rate" value="98.5%" icon={<CheckCircle2 className="w-5 h-5" />} isPositive subtext="Target: 98%" />
      </div>

      <Card title="Expiring &amp; Active Compliance Credentials">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Credential Type</th>
              <th className="px-4 py-3 font-semibold">Entity</th>
              <th className="px-4 py-3 font-semibold">Document #</th>
              <th className="px-4 py-3 font-semibold">Expiration Date</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-semibold text-slate-800">{r.type}</td>
                <td className="px-4 py-3 text-slate-600">{r.entity}</td>
                <td className="px-4 py-3 font-mono text-xs text-blue-600">{r.num}</td>
                <td className="px-4 py-3 text-slate-700 font-medium">{r.expiry}</td>
                <td className="px-4 py-3">
                  <Badge variant={r.status === 'VALID' ? 'success' : 'warning'}>
                    {r.status === 'EXPIRING_SOON' ? 'EXPIRING IN 28 DAYS' : 'VALID'}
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
