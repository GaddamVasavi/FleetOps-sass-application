import React from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ArrowLeft, Edit3, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

export const NotificationsDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Notification Profile &amp; Specifications</h1>
            <p className="text-xs text-slate-500">Record ID: {id || 'N/A'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Edit3 className="w-3.5 h-3.5" />}>Edit</Button>
          <Button variant="danger" size="sm" leftIcon={<Trash2 className="w-3.5 h-3.5" />}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Primary Information" className="lg:col-span-2">
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-100">
              <div>
                <span className="text-slate-400 text-xs block">Operational State</span>
                <Badge variant="success">ACTIVE</Badge>
              </div>
              <div>
                <span className="text-slate-400 text-xs block">Domain Module</span>
                <span className="font-semibold text-slate-700">Notifications</span>
              </div>
            </div>
            <div className="pt-2">
              <span className="text-slate-400 text-xs block mb-1">Configuration &amp; Audit Trail</span>
              <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 font-mono">
                {JSON.stringify({ tenantIsolated: true, domain: "notifications", encryptedAtRest: true }, null, 2)}
              </p>
            </div>
          </div>
        </Card>

        <Card title="System Telemetry">
          <div className="space-y-3 text-xs text-slate-600">
            <p className="flex justify-between"><span>Audit Status:</span> <span className="font-semibold text-emerald-600">Compliant</span></p>
            <p className="flex justify-between"><span>Last Synchronized:</span> <span>Just now</span></p>
            <p className="flex justify-between"><span>Kafka Events:</span> <span>Connected</span></p>
          </div>
        </Card>
      </div>
    </div>
  );
};
