const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Auth Pages
write('frontend/src/pages/auth/LoginPage.tsx', `
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { authApi } from '../../api/authApi';
import { useAuthStore } from '../../stores/authStore';

const loginSchema = z.object({
  usernameOrEmail: z.string().min(1, 'Username or email is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await authApi.login(data);
      login(res.accessToken, res.refreshToken, {
        id: res.userId,
        tenantId: res.tenantId,
        username: res.username,
        email: res.email,
        fullName: res.fullName,
        roles: res.roles,
      });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials or tenant account inactive.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Sign in to your account</h3>
      {error && (
        <div className="p-3 mb-4 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email or Username"
          placeholder="admin@fleetops.io"
          error={errors.usernameOrEmail?.message}
          {...register('usernameOrEmail')}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center text-slate-600">
            <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 mr-2" />
            Remember me
          </label>
          <a href="#" className="font-medium text-blue-600 hover:text-blue-500">Forgot password?</a>
        </div>
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Sign in
        </Button>
      </form>
      <div className="mt-6 text-center text-xs text-slate-500">
        Need a new organization account?{' '}
        <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-500">
          Register organization
        </Link>
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/auth/RegisterPage.tsx', `
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { authApi } from '../../api/authApi';
import { useAuthStore } from '../../stores/authStore';

const registerSchema = z.object({
  organizationName: z.string().min(2, 'Organization name is required'),
  slug: z.string().min(2, 'Tenant slug is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await authApi.register(data);
      login(res.accessToken, res.refreshToken, {
        id: res.userId,
        tenantId: res.tenantId,
        username: res.username,
        email: res.email,
        fullName: res.fullName,
        roles: res.roles,
      });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please verify fields.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Register New Tenant</h3>
      {error && (
        <div className="p-3 mb-4 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Input
          label="Organization Name"
          placeholder="Global Logistics Corp"
          error={errors.organizationName?.message}
          {...register('organizationName')}
        />
        <Input
          label="Tenant Identifier (Slug)"
          placeholder="global-logistics"
          error={errors.slug?.message}
          {...register('slug')}
        />
        <div className="grid grid-cols-2 gap-2">
          <Input label="First Name" placeholder="John" error={errors.firstName?.message} {...register('firstName')} />
          <Input label="Last Name" placeholder="Doe" error={errors.lastName?.message} {...register('lastName')} />
        </div>
        <Input label="Email" type="email" placeholder="admin@globallogistics.com" error={errors.email?.message} {...register('email')} />
        <Input label="Username" placeholder="johndoe" error={errors.username?.message} {...register('username')} />
        <Input label="Password" type="password" placeholder="••••••••" error={errors.password?.message} {...register('password')} />

        <Button type="submit" className="w-full mt-4" isLoading={isLoading}>
          Create Organization &amp; Account
        </Button>
      </form>
      <div className="mt-4 text-center text-xs text-slate-500">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500">
          Sign in
        </Link>
      </div>
    </div>
  );
};
`);

// 2. Dashboard Pages
write('frontend/src/pages/dashboard/TenantAdminDashboard.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { StatsCard } from '../../components/ui/StatsCard';
import { Truck, Users, MapPin, AlertCircle, ShieldCheck, Activity } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const TenantAdminDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Operations Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back, {user?.fullName || 'Manager'}. Here is your enterprise snapshot.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
            Live Telemetry Online
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard title="Total Vehicles" value="48" icon={<Truck className="w-5 h-5" />} change="4.5%" isPositive subtext="vs last month" />
        <StatsCard title="Active Drivers" value="42" icon={<Users className="w-5 h-5" />} change="2 new" isPositive subtext="all certified" />
        <StatsCard title="Active Trips" value="18" icon={<MapPin className="w-5 h-5" />} change="85%" isPositive subtext="on-time SLA" />
        <StatsCard title="Safety Index" value="98.4%" icon={<ShieldCheck className="w-5 h-5" />} change="0.8%" isPositive subtext="0 incidents" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Live Fleet Status" className="lg:col-span-2">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <div className="text-center text-slate-400">
              <Activity className="w-10 h-10 mx-auto mb-2 text-blue-500 animate-pulse" />
              <p className="text-sm font-medium">Real-Time Vehicle Telemetry Matrix</p>
              <p className="text-xs text-slate-400 mt-1">Simulated GPS stream active on 18 deployed assets</p>
            </div>
          </div>
        </Card>

        <Card title="Operational Alerts">
          <div className="space-y-3">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Preventive Maintenance Due</p>
                <p className="text-amber-700 mt-0.5">Vehicle TRK-104 is at 25,000 km threshold.</p>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">License Expiry Reminder</p>
                <p className="text-blue-700 mt-0.5">Driver Marcus Vance license expires in 28 days.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
`);

// 3. Entity Management Pages
write('frontend/src/pages/users/UserListPage.tsx', `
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
`);

write('frontend/src/pages/tenant/OrganizationProfilePage.tsx', `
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
`);

write('frontend/src/pages/fleet/FleetListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const FleetListPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fleet Operations</h1>
          <p className="text-sm text-slate-500 mt-1">Organize assets into regional, long-haul, and express fleets.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Fleet</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card title="North Region Fleet" subtitle="Code: FLT-NORTH">
          <p className="text-xs text-slate-600 mb-3">Primary interstate heavy transport and delivery fleet.</p>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Vehicles: 24</span>
            <Badge variant="success">ACTIVE</Badge>
          </div>
        </Card>
        <Card title="Metro Express" subtitle="Code: FLT-METRO">
          <p className="text-xs text-slate-600 mb-3">Urban last-mile parcel distribution and courier routes.</p>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Vehicles: 18</span>
            <Badge variant="success">ACTIVE</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/fleet/VehicleListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const VehicleListPage: React.FC = () => {
  const vehicles = [
    { id: '1', reg: 'NY-8492-TX', type: 'TRUCK', make: 'Freightliner', model: 'Cascadia', year: 2023, status: 'AVAILABLE' },
    { id: '2', reg: 'CA-1029-VN', type: 'VAN', make: 'Mercedes-Benz', model: 'Sprinter', year: 2024, status: 'ON_TRIP' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vehicle Inventory</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor asset specifications, odometers, and service status.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Vehicle</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Plate Number</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Year</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vehicles.map((v) => (
              <tr key={v.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{v.reg}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{v.make} {v.model}</td>
                <td className="px-4 py-3"><Badge variant="info">{v.type}</Badge></td>
                <td className="px-4 py-3 text-slate-500">{v.year}</td>
                <td className="px-4 py-3"><Badge variant={v.status === 'AVAILABLE' ? 'success' : 'warning'}>{v.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/fleet/DriverListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const DriverListPage: React.FC = () => {
  const drivers = [
    { id: '1', name: 'Marcus Vance', code: 'DRV-001', license: 'CDL-A-98124', score: 98, status: 'AVAILABLE' },
    { id: '2', name: 'Elena Rostova', code: 'DRV-002', license: 'CDL-A-44391', score: 100, status: 'ON_TRIP' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Driver Roster</h1>
          <p className="text-sm text-slate-500 mt-1">Manage certified drivers, license expirations, and safety indexes.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Driver</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Driver</th>
              <th className="px-4 py-3 font-semibold">Code</th>
              <th className="px-4 py-3 font-semibold">License</th>
              <th className="px-4 py-3 font-semibold">Safety Score</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {drivers.map((d) => (
              <tr key={d.id}>
                <td className="px-4 py-3 font-medium text-slate-800">{d.name}</td>
                <td className="px-4 py-3 text-slate-500">{d.code}</td>
                <td className="px-4 py-3 text-slate-500">{d.license}</td>
                <td className="px-4 py-3 font-bold text-emerald-600">{d.score}/100</td>
                <td className="px-4 py-3"><Badge variant={d.status === 'AVAILABLE' ? 'success' : 'warning'}>{d.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

// 4. App Routes, Entry & CSS
write('frontend/src/routes.tsx', `
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from './components/layout/AuthLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { TenantAdminDashboard } from './pages/dashboard/TenantAdminDashboard';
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

write('frontend/src/App.tsx', `
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppRoutes } from './routes';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
export default App;
`);

write('frontend/src/main.tsx', `
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`);

write('frontend/src/index.css', `
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  min-height: 100vh;
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
`);

write('frontend/src/test/auth.test.ts', `
import { describe, it, expect } from 'vitest';
import { useAuthStore } from '../stores/authStore';

describe('Auth Store', () => {
  it('should initialize with default unauthenticated state', () => {
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
  });
});
`);

console.log('Frontend pages and routes generated.');
