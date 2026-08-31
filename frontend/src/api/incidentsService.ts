import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';

export const incidentsService = {
  getAll: async (params?: PageParams): Promise<PagedResponse<any>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<any>>>('/incidents', { params });
    return res.data.data;
  },
  getById: async (id: string): Promise<any> => {
    const res = await apiClient.get<ApiResponse<any>>(`/incidents/${id}`);
    return res.data.data;
  },
  create: async (data: any): Promise<any> => {
    const res = await apiClient.post<ApiResponse<any>>('/incidents', data);
    return res.data.data;
  },
  update: async (id: string, data: any): Promise<any> => {
    const res = await apiClient.put<ApiResponse<any>>(`/incidents/${id}`, data);
    return res.data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/incidents/${id}`);
  },
};
