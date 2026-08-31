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
