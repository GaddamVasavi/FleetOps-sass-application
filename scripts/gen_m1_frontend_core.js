const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. types
write('frontend/src/types/common.ts', `
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
  correlationId?: string;
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface PageParams {
  page?: number;
  size?: number;
  sort?: string;
  search?: string;
}
`);

write('frontend/src/types/auth.ts', `
export interface UserInfo {
  id: string;
  tenantId: string;
  email: string;
  username: string;
  fullName: string;
  roles: string[];
  avatarUrl?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  userId: string;
  tenantId: string;
  username: string;
  email: string;
  fullName: string;
  roles: string[];
  mfaRequired: boolean;
}

export interface LoginPayload {
  usernameOrEmail: string;
  password: string;
  tenantSlug?: string;
}

export interface RegisterPayload {
  organizationName: string;
  slug: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}
`);

write('frontend/src/types/tenant.ts', `
export type TenantStatus = 'TRIAL' | 'ACTIVE' | 'SUSPENDED' | 'CANCELLED';
export type SubscriptionPlan = 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE' | 'CUSTOM';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  status: TenantStatus;
  plan: SubscriptionPlan;
  billingEmail: string;
  phone?: string;
  currency: string;
  timezone: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  logoUrl?: string;
  maxVehicles: number;
  maxDrivers: number;
  maxUsers: number;
  trialEndsAt?: string;
  subscriptionEndsAt?: string;
  active: boolean;
  createdAt: string;
}

export interface TenantSettings {
  tenantId: string;
  requireMfa: boolean;
  sessionTimeoutMinutes: number;
  passwordExpiryDays: number;
  allowDriverAppLogin: boolean;
  speedLimitKmh: number;
  idleTimeAlertMinutes: number;
  fuelUnit: string;
  distanceUnit: string;
  currencySymbol: string;
  dateFormat: string;
  timeFormat: string;
}
`);

write('frontend/src/types/user.ts', `
export type UserStatus = 'ACTIVE' | 'PENDING_VERIFICATION' | 'SUSPENDED' | 'INACTIVE' | 'LOCKED';

export interface Role {
  id: string;
  name: string;
  code: string;
  description?: string;
  systemRole: boolean;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  phoneNumber?: string;
  avatarUrl?: string;
  status: UserStatus;
  departmentId?: string;
  teamId?: string;
  mfaEnabled: boolean;
  emailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  roles: Role[];
}
`);

write('frontend/src/types/fleet.ts', `
export type FleetStatus = 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'ARCHIVED';
export type FleetType = 'GENERAL' | 'LONG_HAUL' | 'LAST_MILE' | 'REFRIGERATED' | 'HEAVY_DUTY';

export interface Fleet {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  description?: string;
  fleetType: FleetType;
  status: FleetStatus;
  managerUserId?: string;
  operatingRegion?: string;
  colorCode?: string;
  createdAt: string;
}
`);

write('frontend/src/types/vehicle.ts', `
export type VehicleStatus = 'AVAILABLE' | 'ASSIGNED' | 'ON_TRIP' | 'MAINTENANCE' | 'OUT_OF_SERVICE' | 'RETIRED';
export type VehicleType = 'TRUCK' | 'VAN' | 'PICKUP' | 'TRAILER' | 'BUS' | 'MOTORCYCLE' | 'CAR';
export type FuelType = 'DIESEL' | 'GASOLINE' | 'ELECTRIC' | 'HYBRID' | 'CNG' | 'LPG';

export interface Vehicle {
  id: string;
  tenantId: string;
  fleetId?: string;
  registrationNumber: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  vehicleType: VehicleType;
  fuelType: FuelType;
  cargoCapacityKg: number;
  cargoVolumeM3: number;
  currentOdometerKm: number;
  fuelEfficiencyKmPerLiter?: number;
  status: VehicleStatus;
  purchaseDate?: string;
  insurancePolicyNumber?: string;
  insuranceExpiryDate?: string;
  registrationExpiryDate?: string;
  createdAt: string;
}
`);

write('frontend/src/types/driver.ts', `
export type DriverStatus = 'AVAILABLE' | 'ASSIGNED' | 'ON_TRIP' | 'OFF_DUTY' | 'SUSPENDED' | 'INACTIVE';
export type LicenseType = 'CLASS_A_CDL' | 'CLASS_B_CDL' | 'CLASS_C_CDL' | 'COMMERCIAL' | 'STANDARD' | 'MOTORCYCLE';

export interface Driver {
  id: string;
  tenantId: string;
  userId?: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  email: string;
  phoneNumber: string;
  employeeCode: string;
  licenseNumber: string;
  licenseType: LicenseType;
  licenseExpiryDate: string;
  status: DriverStatus;
  safetyScore: number;
  totalTripsCompleted: number;
  totalDistanceDrivenKm: number;
  createdAt: string;
}
`);

// 2. api client & endpoints
write('frontend/src/api/client.ts', `
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/authStore';

export const apiClient = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;
  const tenantId = useAuthStore.getState().tenantId;

  if (token && config.headers) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  if (tenantId && config.headers) {
    config.headers['X-Tenant-ID'] = tenantId;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
`);

write('frontend/src/api/authApi.ts', `
import { apiClient } from './client';
import { ApiResponse } from '../types/common';
import { AuthResponse, LoginPayload, RegisterPayload } from '../types/auth';

export const authApi = {
  login: async (data: LoginPayload): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return res.data.data;
  },
  register: async (data: RegisterPayload): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return res.data.data;
  },
  refreshToken: async (token: string): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/refresh', null, {
      params: { refreshToken: token },
    });
    return res.data.data;
  },
  logout: async (token?: string): Promise<void> => {
    await apiClient.post('/auth/logout', null, { params: { refreshToken: token } });
  },
};
`);

write('frontend/src/api/tenantApi.ts', `
import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';
import { Tenant, TenantSettings, TenantStatus } from '../types/tenant';

export const tenantApi = {
  getTenants: async (params?: PageParams): Promise<PagedResponse<Tenant>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Tenant>>>('/tenants', { params });
    return res.data.data;
  },
  getTenant: async (id: string): Promise<Tenant> => {
    const res = await apiClient.get<ApiResponse<Tenant>>(\`/tenants/\${id}\`);
    return res.data.data;
  },
  updateTenant: async (id: string, data: Partial<Tenant>): Promise<Tenant> => {
    const res = await apiClient.put<ApiResponse<Tenant>>(\`/tenants/\${id}\`, data);
    return res.data.data;
  },
  updateStatus: async (id: string, status: TenantStatus): Promise<Tenant> => {
    const res = await apiClient.patch<ApiResponse<Tenant>>(\`/tenants/\${id}/status\`, null, { params: { status } });
    return res.data.data;
  },
  getSettings: async (id: string): Promise<TenantSettings> => {
    const res = await apiClient.get<ApiResponse<TenantSettings>>(\`/tenants/\${id}/settings\`);
    return res.data.data;
  },
  updateSettings: async (id: string, settings: Partial<TenantSettings>): Promise<TenantSettings> => {
    const res = await apiClient.put<ApiResponse<TenantSettings>>(\`/tenants/\${id}/settings\`, settings);
    return res.data.data;
  },
};
`);

write('frontend/src/api/userApi.ts', `
import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';
import { User } from '../types/user';

export const userApi = {
  getUsers: async (params?: PageParams): Promise<PagedResponse<User>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<User>>>('/users', { params });
    return res.data.data;
  },
  getUser: async (id: string): Promise<User> => {
    const res = await apiClient.get<ApiResponse<User>>(\`/users/\${id}\`);
    return res.data.data;
  },
  createUser: async (data: Partial<User>): Promise<User> => {
    const res = await apiClient.post<ApiResponse<User>>('/users', data);
    return res.data.data;
  },
  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    const res = await apiClient.put<ApiResponse<User>>(\`/users/\${id}\`, data);
    return res.data.data;
  },
  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(\`/users/\${id}\`);
  },
};
`);

write('frontend/src/api/fleetApi.ts', `
import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';
import { Fleet } from '../types/fleet';
import { Vehicle } from '../types/vehicle';
import { Driver } from '../types/driver';

export const fleetApi = {
  getFleets: async (params?: PageParams): Promise<PagedResponse<Fleet>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Fleet>>>('/fleets', { params });
    return res.data.data;
  },
  createFleet: async (data: Partial<Fleet>): Promise<Fleet> => {
    const res = await apiClient.post<ApiResponse<Fleet>>('/fleets', data);
    return res.data.data;
  },
  getVehicles: async (params?: PageParams): Promise<PagedResponse<Vehicle>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Vehicle>>>('/vehicles', { params });
    return res.data.data;
  },
  createVehicle: async (data: Partial<Vehicle>): Promise<Vehicle> => {
    const res = await apiClient.post<ApiResponse<Vehicle>>('/vehicles', data);
    return res.data.data;
  },
  getDrivers: async (params?: PageParams): Promise<PagedResponse<Driver>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Driver>>>('/drivers', { params });
    return res.data.data;
  },
  createDriver: async (data: Partial<Driver>): Promise<Driver> => {
    const res = await apiClient.post<ApiResponse<Driver>>('/drivers', data);
    return res.data.data;
  },
};
`);

// 3. stores
write('frontend/src/stores/authStore.ts', `
import { create } from 'zustand';
import { UserInfo } from '../types/auth';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: UserInfo | null;
  tenantId: string | null;
  isAuthenticated: boolean;
  login: (token: string, refreshToken: string, user: UserInfo) => void;
  logout: () => void;
  setTenantId: (tenantId: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: localStorage.getItem('fleetops_access_token'),
  refreshToken: localStorage.getItem('fleetops_refresh_token'),
  user: localStorage.getItem('fleetops_user') ? JSON.parse(localStorage.getItem('fleetops_user')!) : null,
  tenantId: localStorage.getItem('fleetops_tenant_id'),
  isAuthenticated: !!localStorage.getItem('fleetops_access_token'),

  login: (accessToken, refreshToken, user) => {
    localStorage.setItem('fleetops_access_token', accessToken);
    localStorage.setItem('fleetops_refresh_token', refreshToken);
    localStorage.setItem('fleetops_user', JSON.stringify(user));
    if (user.tenantId) {
      localStorage.setItem('fleetops_tenant_id', user.tenantId);
    }
    set({ accessToken, refreshToken, user, tenantId: user.tenantId, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('fleetops_access_token');
    localStorage.removeItem('fleetops_refresh_token');
    localStorage.removeItem('fleetops_user');
    localStorage.removeItem('fleetops_tenant_id');
    set({ accessToken: null, refreshToken: null, user: null, tenantId: null, isAuthenticated: false });
  },

  setTenantId: (tenantId) => {
    localStorage.setItem('fleetops_tenant_id', tenantId);
    set({ tenantId });
  },
}));
`);

write('frontend/src/stores/uiStore.ts', `
import { create } from 'zustand';

interface UiState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  activeModal: string | null;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  openModal: (id: string) => void;
  closeModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  theme: 'light',
  activeModal: null,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setTheme: (theme) => set({ theme }),
  openModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),
}));
`);

// 4. hooks
write('frontend/src/hooks/useAuth.ts', `
import { useAuthStore } from '../stores/authStore';

export function useAuth() {
  const { user, isAuthenticated, login, logout, tenantId } = useAuthStore();
  const hasRole = (role: string) => user?.roles.includes(role) ?? false;
  const isSuperAdmin = hasRole('ROLE_SUPER_ADMIN');
  const isTenantAdmin = hasRole('ROLE_TENANT_ADMIN') || isSuperAdmin;
  const isFleetManager = hasRole('ROLE_FLEET_MANAGER') || isTenantAdmin;
  const isDispatcher = hasRole('ROLE_DISPATCHER') || isTenantAdmin;
  const isDriver = hasRole('ROLE_DRIVER');

  return {
    user,
    isAuthenticated,
    tenantId,
    login,
    logout,
    hasRole,
    isSuperAdmin,
    isTenantAdmin,
    isFleetManager,
    isDispatcher,
    isDriver,
  };
}
`);

console.log('Frontend core modules written');
