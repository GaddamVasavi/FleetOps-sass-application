import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';

interface MaintenanceDetailDrawerProps {
  data: any;
  isOpen: boolean;
  onClose: () => void;
}

export const MaintenanceDetailDrawer: React.FC<MaintenanceDetailDrawerProps> = ({
  data,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-96 bg-white shadow-2xl border-l border-slate-200 p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{data.name || data.code || 'Maintenance'}</h3>
            <p className="text-xs text-slate-400">ID: {data.id || 'N/A'}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">?</button>
        </div>

        <div className="space-y-3 py-4 text-sm">
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Status</span>
            <Badge variant="success">{data.status || 'ACTIVE'}</Badge>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Code</span>
            <span className="font-mono text-xs font-semibold text-slate-700">{data.code || 'N/A'}</span>
          </div>
          <div className="py-1">
            <span className="text-slate-500 block text-xs mb-1">Details</span>
            <p className="text-slate-700 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              {data.description || 'No additional notes provided.'}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex gap-2">
        <Button variant="outline" className="w-full" onClick={onClose}>Close</Button>
        <Button className="w-full">Edit</Button>
      </div>
    </div>
  );
};
