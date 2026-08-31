import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';

export const documentsService = {
  getAll: async (params?: PageParams): Promise<PagedResponse<any>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<any>>>('/documents', { params });
    return res.data.data;
  },
  getById: async (id: string): Promise<any> => {
    const res = await apiClient.get<ApiResponse<any>>(`/documents/${id}`);
    return res.data.data;
  },
  create: async (data: any): Promise<any> => {
    const res = await apiClient.post<ApiResponse<any>>('/documents', data);
    return res.data.data;
  },
  update: async (id: string, data: any): Promise<any> => {
    const res = await apiClient.put<ApiResponse<any>>(`/documents/${id}`, data);
    return res.data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/documents/${id}`);
  },
};
