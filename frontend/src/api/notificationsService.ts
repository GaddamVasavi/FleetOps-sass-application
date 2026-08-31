import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';

export const notificationsService = {
  getAll: async (params?: PageParams): Promise<PagedResponse<any>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<any>>>('/notifications', { params });
    return res.data.data;
  },
  getById: async (id: string): Promise<any> => {
    const res = await apiClient.get<ApiResponse<any>>(`/notifications/${id}`);
    return res.data.data;
  },
  create: async (data: any): Promise<any> => {
    const res = await apiClient.post<ApiResponse<any>>('/notifications', data);
    return res.data.data;
  },
  update: async (id: string, data: any): Promise<any> => {
    const res = await apiClient.put<ApiResponse<any>>(`/notifications/${id}`, data);
    return res.data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/notifications/${id}`);
  },
};
