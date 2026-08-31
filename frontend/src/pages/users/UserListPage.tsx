import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, UserCheck } from 'lucide-react';

export const UserListPage: React.FC = () => {
  const users = [
    { id: '1', name: 'System Admin', email: 'admin@fleetops.io', role: 'TENANT_ADMIN', status: 'ACTIVE' },
    { id: '2', name: 'Sarah Connor', email: 'sconnor@fleetops.io', role: 'DISPATCHER', status: 'ACTIVE' },
    { id: '3', name: 'Marcus Vance', email: 'mvance@fleetops.io', role: 'DRIVER', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage team members, roles, and authorization policies.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Invite User</Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="px-4 py-3 text-slate-500">{u.email}</td>
                  <td className="px-4 py-3"><Badge variant="info">{u.role}</Badge></td>
                  <td className="px-4 py-3"><Badge variant="success">{u.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
