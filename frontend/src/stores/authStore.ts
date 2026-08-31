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
