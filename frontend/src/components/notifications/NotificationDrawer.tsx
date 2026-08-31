import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Bell, CheckCheck, X, AlertTriangle, ShieldCheck, Truck, Wrench } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: string;
  priority: 'NORMAL' | 'HIGH' | 'URGENT';
  time: string;
  read: boolean;
}

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockNotifications: NotificationItem[] = [
  { id: '1', title: 'Geofence Entry Alert', message: 'Vehicle NY-8912-TX entered Newark Logistics Hub', category: 'TRACKING', priority: 'NORMAL', time: '10m ago', read: false },
  { id: '2', title: 'Compliance Expiry Notice', message: 'Marcus Vance CDL-A renewal required in 28 days', category: 'COMPLIANCE', priority: 'HIGH', time: '1h ago', read: false },
  { id: '3', title: 'Preventive Maintenance Due', message: 'Work order scheduled for Freightliner Cascadia', category: 'MAINTENANCE', priority: 'NORMAL', time: '3h ago', read: true },
];

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-96 bg-white shadow-2xl border-l border-slate-200 p-6 flex flex-col justify-between animate-in slide-in-from-right duration-200">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 text-lg">Notifications</h3>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-bold">2 unread</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">?</button>
        </div>

        <div className="space-y-3 py-4 overflow-y-auto max-h-[calc(100vh-180px)]">
          {mockNotifications.map((n) => (
            <div
              key={n.id}
              className={`p-3.5 rounded-xl border transition-colors ${n.read ? 'bg-white border-slate-100' : 'bg-blue-50/40 border-blue-100'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{n.category}</span>
                <span className="text-[10px] text-slate-400">{n.time}</span>
              </div>
              <h5 className="font-semibold text-xs text-slate-900">{n.title}</h5>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex gap-2">
        <Button variant="outline" className="w-full" leftIcon={<CheckCheck className="w-4 h-4" />}>
          Mark All Read
        </Button>
      </div>
    </div>
  );
};
