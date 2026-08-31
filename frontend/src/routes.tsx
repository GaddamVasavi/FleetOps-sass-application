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
