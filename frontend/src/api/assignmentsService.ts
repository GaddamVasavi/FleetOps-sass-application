import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';

export const assignmentsService = {
  getAll: async (params?: PageParams): Promise<PagedResponse<any>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<any>>>('/assignments', { params });
    return res.data.data;
  },
  getById: async (id: string): Promise<any> => {
    const res = await apiClient.get<ApiResponse<any>>(`/assignments/${id}`);
    return res.data.data;
  },
  create: async (data: any): Promise<any> => {
    const res = await apiClient.post<ApiResponse<any>>('/assignments', data);
    return res.data.data;
  },
  update: async (id: string, data: any): Promise<any> => {
    const res = await apiClient.put<ApiResponse<any>>(`/assignments/${id}`, data);
    return res.data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/assignments/${id}`);
  },
};
