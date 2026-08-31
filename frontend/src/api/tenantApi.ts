import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';
import { Tenant, TenantSettings, TenantStatus } from '../types/tenant';

export const tenantApi = {
  getTenants: async (params?: PageParams): Promise<PagedResponse<Tenant>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<Tenant>>>('/tenants', { params });
    return res.data.data;
  },
  getTenant: async (id: string): Promise<Tenant> => {
    const res = await apiClient.get<ApiResponse<Tenant>>(`/tenants/${id}`);
    return res.data.data;
  },
  updateTenant: async (id: string, data: Partial<Tenant>): Promise<Tenant> => {
    const res = await apiClient.put<ApiResponse<Tenant>>(`/tenants/${id}`, data);
    return res.data.data;
  },
  updateStatus: async (id: string, status: TenantStatus): Promise<Tenant> => {
    const res = await apiClient.patch<ApiResponse<Tenant>>(`/tenants/${id}/status`, null, { params: { status } });
    return res.data.data;
  },
  getSettings: async (id: string): Promise<TenantSettings> => {
    const res = await apiClient.get<ApiResponse<TenantSettings>>(`/tenants/${id}/settings`);
    return res.data.data;
  },
  updateSettings: async (id: string, settings: Partial<TenantSettings>): Promise<TenantSettings> => {
    const res = await apiClient.put<ApiResponse<TenantSettings>>(`/tenants/${id}/settings`, settings);
    return res.data.data;
  },
};
