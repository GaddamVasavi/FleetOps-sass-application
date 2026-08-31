const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Frontend Pages
write('frontend/src/pages/compliance/ComplianceDashboardPage.tsx', `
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
`);

write('frontend/src/pages/incidents/IncidentListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, AlertOctagon } from 'lucide-react';

export const IncidentListPage: React.FC = () => {
  const incidents = [
    { id: '1', num: 'INC-10291', type: 'VEHICLE_DAMAGE', severity: 'MEDIUM', entity: 'TRK-104', date: '2026-08-20', status: 'INVESTIGATING' },
    { id: '2', num: 'INC-10292', type: 'DELIVERY_DISPUTE', severity: 'LOW', entity: 'ORD-8921', date: '2026-08-25', status: 'RESOLVED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Incident &amp; Safety Investigations</h1>
          <p className="text-sm text-slate-500 mt-1">Record accidents, vehicle damage, cargo discrepancies, and corrective actions.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Report Incident</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Incident #</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Severity</th>
              <th className="px-4 py-3 font-semibold">Involved Asset</th>
              <th className="px-4 py-3 font-semibold">Incident Date</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {incidents.map((i) => (
              <tr key={i.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{i.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{i.type}</td>
                <td className="px-4 py-3">
                  <Badge variant={i.severity === 'HIGH' ? 'danger' : 'warning'}>{i.severity}</Badge>
                </td>
                <td className="px-4 py-3 text-slate-600">{i.entity}</td>
                <td className="px-4 py-3 text-slate-500">{i.date}</td>
                <td className="px-4 py-3"><Badge variant="info">{i.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/analytics/EnterpriseAnalyticsPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { TrendingUp, BarChart3, ShieldCheck, DollarSign, Activity } from 'lucide-react';

export const EnterpriseAnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Executive &amp; Operational Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Cross-domain telemetry, fleet profitability, delivery SLA performance, and safety KPIs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Operating Revenue" value="$184,500" icon={<DollarSign className="w-5 h-5" />} change="12.4%" isPositive subtext="this month" />
        <StatsCard title="On-Time Delivery" value="96.2%" icon={<TrendingUp className="w-5 h-5" />} isPositive subtext="SLA 95.0%" />
        <StatsCard title="Fleet Utilization" value="88.4%" icon={<Activity className="w-5 h-5" />} isPositive subtext="Active duty" />
        <StatsCard title="Avg Driver Safety" value="98.2 / 100" icon={<ShieldCheck className="w-5 h-5" />} isPositive subtext="0 criticals" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Monthly Freight Revenue vs Operating Cost">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center text-slate-400">
              <BarChart3 className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-xs font-semibold text-slate-700">Financial Performance Matrix</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Net Operational Margin: +49.9%</p>
            </div>
          </div>
        </Card>

        <Card title="Route Delivery Velocity &amp; Turnaround Times">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center text-slate-400">
              <Activity className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
              <p className="text-xs font-semibold text-slate-700">Dispatch Turnaround SLA</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Average Stop Duration: 14.2 minutes</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/support/SupportTicketListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const SupportTicketListPage: React.FC = () => {
  const tickets = [
    { id: '1', num: 'TCK-8819', subject: 'Expedited Delivery SLA Confirmation', cust: 'Apex Manufacturing', priority: 'HIGH', status: 'IN_PROGRESS' },
    { id: '2', num: 'TCK-8820', subject: 'Invoice Itemization Query #INV-001', cust: 'Global Supply Ltd', priority: 'MEDIUM', status: 'OPEN' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Support Desk</h1>
          <p className="text-sm text-slate-500 mt-1">Manage shipper inquiries, delivery exceptions, and SLA escalation policies.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>New Ticket</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Ticket #</th>
              <th className="px-4 py-3 font-semibold">Subject</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Priority</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{t.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{t.subject}</td>
                <td className="px-4 py-3 text-slate-600">{t.cust}</td>
                <td className="px-4 py-3"><Badge variant={t.priority === 'HIGH' ? 'danger' : 'info'}>{t.priority}</Badge></td>
                <td className="px-4 py-3"><Badge variant="warning">{t.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

// 2. Update Sidebar & Routes
write('frontend/src/components/layout/Sidebar.tsx', `
import React from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard, Truck, Users, MapPin, Package, Send,
  Warehouse as WhIcon, Fuel, Wrench, DollarSign, Receipt,
  ShieldCheck, AlertOctagon, BarChart3, HelpCircle,
  Building2, Settings, Route as RouteIcon, Briefcase
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Live Tracking', path: '/tracking', icon: MapPin },
    { label: 'Dispatch Cockpit', path: '/dispatch', icon: Send },
    { label: 'Trips', path: '/trips', icon: RouteIcon },
    { label: 'Routes', path: '/routes', icon: MapPin },
    { label: 'Orders', path: '/orders', icon: Briefcase },
    { label: 'Shipments', path: '/shipments', icon: Package },
    { label: 'Warehouses', path: '/warehouses', icon: WhIcon },
    { label: 'Inventory', path: '/inventory', icon: Package },
    { label: 'Fuel Management', path: '/fuel', icon: Fuel },
    { label: 'Maintenance', path: '/maintenance', icon: Wrench },
    { label: 'Expenses', path: '/expenses', icon: DollarSign },
    { label: 'Invoices & Billing', path: '/billing', icon: Receipt },
    { label: 'Compliance', path: '/compliance', icon: ShieldCheck },
    { label: 'Incidents', path: '/incidents', icon: AlertOctagon },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Support Desk', path: '/support', icon: HelpCircle },
    { label: 'Customers', path: '/customers', icon: Users },
    { label: 'Fleets', path: '/fleets', icon: Truck },
    { label: 'Vehicles', path: '/vehicles', icon: Truck },
    { label: 'Drivers', path: '/drivers', icon: Users },
    { label: 'Users & Teams', path: '/users', icon: Users },
    { label: 'Organization', path: '/organization', icon: Building2 },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0">
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
          <Truck className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-white tracking-wide text-lg">FleetOps</span>
          <span className="ml-1 text-[10px] uppercase tracking-wider font-semibold text-blue-400 bg-blue-950 px-1.5 py-0.5 rounded border border-blue-800">SaaS</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                )
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
`);

write('frontend/src/routes.tsx', `
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from './components/layout/AuthLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { TenantAdminDashboard } from './pages/dashboard/TenantAdminDashboard';
import { LiveTrackingPage } from './pages/tracking/LiveTrackingPage';
import { DispatchCockpitPage } from './pages/dispatch/DispatchCockpitPage';
import { TripListPage } from './pages/trips/TripListPage';
import { RouteListPage } from './pages/routes/RouteListPage';
import { OrderListPage } from './pages/orders/OrderListPage';
import { ShipmentListPage } from './pages/shipments/ShipmentListPage';
import { CustomerListPage } from './pages/customers/CustomerListPage';
import { WarehouseListPage } from './pages/warehouse/WarehouseListPage';
import { InventoryListPage } from './pages/warehouse/InventoryListPage';
import { FuelManagementPage } from './pages/fuel/FuelManagementPage';
import { MaintenanceDashboardPage } from './pages/maintenance/MaintenanceDashboardPage';
import { ExpenseListPage } from './pages/expenses/ExpenseListPage';
import { InvoiceListPage } from './pages/billing/InvoiceListPage';
import { ComplianceDashboardPage } from './pages/compliance/ComplianceDashboardPage';
import { IncidentListPage } from './pages/incidents/IncidentListPage';
import { EnterpriseAnalyticsPage } from './pages/analytics/EnterpriseAnalyticsPage';
import { SupportTicketListPage } from './pages/support/SupportTicketListPage';
import { UserListPage } from './pages/users/UserListPage';
import { OrganizationProfilePage } from './pages/tenant/OrganizationProfilePage';
import { FleetListPage } from './pages/fleet/FleetListPage';
import { VehicleListPage } from './pages/fleet/VehicleListPage';
import { DriverListPage } from './pages/fleet/DriverListPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<TenantAdminDashboard />} />
        <Route path="/tracking" element={<LiveTrackingPage />} />
        <Route path="/dispatch" element={<DispatchCockpitPage />} />
        <Route path="/trips" element={<TripListPage />} />
        <Route path="/routes" element={<RouteListPage />} />
        <Route path="/orders" element={<OrderListPage />} />
        <Route path="/shipments" element={<ShipmentListPage />} />
        <Route path="/warehouses" element={<WarehouseListPage />} />
        <Route path="/inventory" element={<InventoryListPage />} />
        <Route path="/fuel" element={<FuelManagementPage />} />
        <Route path="/maintenance" element={<MaintenanceDashboardPage />} />
        <Route path="/expenses" element={<ExpenseListPage />} />
        <Route path="/billing" element={<InvoiceListPage />} />
        <Route path="/compliance" element={<ComplianceDashboardPage />} />
        <Route path="/incidents" element={<IncidentListPage />} />
        <Route path="/analytics" element={<EnterpriseAnalyticsPage />} />
        <Route path="/support" element={<SupportTicketListPage />} />
        <Route path="/customers" element={<CustomerListPage />} />
        <Route path="/users" element={<UserListPage />} />
        <Route path="/organization" element={<OrganizationProfilePage />} />
        <Route path="/fleets" element={<FleetListPage />} />
        <Route path="/vehicles" element={<VehicleListPage />} />
        <Route path="/drivers" element={<DriverListPage />} />
        <Route path="/settings" element={<OrganizationProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};
`);

console.log('M4 Frontend views generated.');
