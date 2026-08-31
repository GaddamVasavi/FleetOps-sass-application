const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Frontend Pages
write('frontend/src/pages/warehouse/WarehouseListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Warehouse as WhIcon } from 'lucide-react';

export const WarehouseListPage: React.FC = () => {
  const warehouses = [
    { id: '1', code: 'WH-EAST-01', name: 'Newark Distribution Center', city: 'Newark, NJ', cap: '12,000 sqm', status: 'ACTIVE' },
    { id: '2', code: 'WH-MIDWEST-02', name: 'Chicago Logistics Park', city: 'Chicago, IL', cap: '25,000 sqm', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Warehouses &amp; Facilities</h1>
          <p className="text-sm text-slate-500 mt-1">Manage fulfillment depots, storage locations, and receiving docks.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Warehouse</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {warehouses.map((w) => (
          <Card key={w.id} title={w.name} subtitle={w.code}>
            <div className="space-y-2 text-xs text-slate-600 mb-4">
              <p><span className="font-semibold text-slate-700">Location:</span> {w.city}</p>
              <p><span className="font-semibold text-slate-700">Capacity:</span> {w.cap}</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <Badge variant="success">{w.status}</Badge>
              <Button size="sm" variant="outline">View Storage Bins</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/warehouse/InventoryListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const InventoryListPage: React.FC = () => {
  const products = [
    { id: '1', sku: 'SKU-PAL-001', name: 'Industrial Euro Pallets (Oak)', onHand: 420, reserved: 40, available: 380, reorder: 50 },
    { id: '2', sku: 'SKU-STR-042', name: 'Heavy Duty Ratchet Straps 5T', onHand: 15, reserved: 0, available: 15, reorder: 30 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory &amp; SKU Catalog</h1>
          <p className="text-sm text-slate-500 mt-1">Track stock levels across warehouses with automated reorder alerts.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Product</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">SKU</th>
              <th className="px-4 py-3 font-semibold">Item Name</th>
              <th className="px-4 py-3 font-semibold">On Hand</th>
              <th className="px-4 py-3 font-semibold">Available</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{p.sku}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{p.name}</td>
                <td className="px-4 py-3 text-slate-700 font-semibold">{p.onHand}</td>
                <td className="px-4 py-3 text-slate-700 font-bold">{p.available}</td>
                <td className="px-4 py-3">
                  <Badge variant={p.available <= p.reorder ? 'danger' : 'success'}>
                    {p.available <= p.reorder ? 'LOW STOCK' : 'OPTIMAL'}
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

write('frontend/src/pages/fuel/FuelManagementPage.tsx', `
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
`);

write('frontend/src/pages/maintenance/MaintenanceDashboardPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Wrench, Plus, Clock } from 'lucide-react';

export const MaintenanceDashboardPage: React.FC = () => {
  const workOrders = [
    { id: '1', num: 'WO-1092', vehicle: 'TRK-101', type: 'PREVENTIVE', cost: '$450.00', status: 'IN_PROGRESS' },
    { id: '2', num: 'WO-1093', vehicle: 'TRK-104', type: 'CORRECTIVE', cost: '$1,200.00', status: 'OPEN' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Maintenance &amp; Work Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Preventive maintenance schedules, repair work orders, and vehicle downtime.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Work Order</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Work Order #</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Estimated Cost</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {workOrders.map((w) => (
              <tr key={w.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{w.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{w.vehicle}</td>
                <td className="px-4 py-3"><Badge variant="info">{w.type}</Badge></td>
                <td className="px-4 py-3 font-semibold text-slate-900">{w.cost}</td>
                <td className="px-4 py-3"><Badge variant={w.status === 'IN_PROGRESS' ? 'warning' : 'neutral'}>{w.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/expenses/ExpenseListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Check, X } from 'lucide-react';

export const ExpenseListPage: React.FC = () => {
  const expenses = [
    { id: '1', num: 'EXP-8891', driver: 'Marcus Vance', type: 'TOLL', amount: '$45.50', status: 'PENDING' },
    { id: '2', num: 'EXP-8892', driver: 'Elena Rostova', type: 'LODGING', amount: '$120.00', status: 'APPROVED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Driver &amp; Trip Expenses</h1>
          <p className="text-sm text-slate-500 mt-1">Submit travel expenses, receipts, tolls, and manage finance approval queues.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Submit Expense</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Expense #</th>
              <th className="px-4 py-3 font-semibold">Driver</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Approval Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.map((e) => (
              <tr key={e.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{e.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{e.driver}</td>
                <td className="px-4 py-3"><Badge variant="info">{e.type}</Badge></td>
                <td className="px-4 py-3 font-semibold text-slate-900">{e.amount}</td>
                <td className="px-4 py-3"><Badge variant={e.status === 'APPROVED' ? 'success' : 'warning'}>{e.status}</Badge></td>
                <td className="px-4 py-3 text-right">
                  {e.status === 'PENDING' && (
                    <div className="flex items-center justify-end gap-1">
                      <Button size="sm" variant="secondary" className="text-emerald-700 bg-emerald-50 hover:bg-emerald-100"><Check className="w-3 h-3" /></Button>
                      <Button size="sm" variant="secondary" className="text-red-700 bg-red-50 hover:bg-red-100"><X className="w-3 h-3" /></Button>
                    </div>
                  )}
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

write('frontend/src/pages/billing/InvoiceListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Download } from 'lucide-react';

export const InvoiceListPage: React.FC = () => {
  const invoices = [
    { id: '1', num: 'INV-2026-001', customer: 'Apex Manufacturing', total: '$14,500.00', balance: '$0.00', status: 'PAID' },
    { id: '2', num: 'INV-2026-002', customer: 'Global Supply Ltd', total: '$8,200.00', balance: '$8,200.00', status: 'ISSUED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing &amp; Invoices</h1>
          <p className="text-sm text-slate-500 mt-1">Generate customer logistics invoices, manage payment reconciliations and balances.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Generate Invoice</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Invoice #</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Total Amount</th>
              <th className="px-4 py-3 font-semibold">Remaining Balance</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{inv.num}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{inv.customer}</td>
                <td className="px-4 py-3 font-bold text-slate-900">{inv.total}</td>
                <td className="px-4 py-3 text-slate-600 font-semibold">{inv.balance}</td>
                <td className="px-4 py-3"><Badge variant={inv.status === 'PAID' ? 'success' : 'warning'}>{inv.status}</Badge></td>
                <td className="px-4 py-3 text-right">
                  <Button size="sm" variant="ghost" leftIcon={<Download className="w-3.5 h-3.5" />}>PDF</Button>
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

// 2. Update Sidebar & Routes
write('frontend/src/components/layout/Sidebar.tsx', `
import React from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard, Truck, Users, MapPin, Package, Send,
  Warehouse as WhIcon, Fuel, Wrench, DollarSign, Receipt,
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

console.log('M3 Frontend views and navigation generated.');
