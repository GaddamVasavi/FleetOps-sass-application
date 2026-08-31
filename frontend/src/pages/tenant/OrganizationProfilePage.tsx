import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Building2 } from 'lucide-react';

export const OrganizationProfilePage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Organization Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage corporate tenant profile, default currency, and compliance rules.</p>
      </div>

      <Card title="Company Profile">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Organization Name" defaultValue="Global Logistics Corp" />
            <Input label="Tenant Slug" defaultValue="global-logistics" disabled />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Billing Email" defaultValue="billing@globallogistics.com" />
            <Input label="Phone Number" defaultValue="+1 (555) 987-6543" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Currency" defaultValue="USD" />
            <Input label="Timezone" defaultValue="America/New_York" />
            <Input label="Max Vehicles" defaultValue="50" disabled />
          </div>
          <div className="pt-2">
            <Button>Save Changes</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
