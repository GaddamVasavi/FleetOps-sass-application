import { apiClient } from './client';
import { ApiResponse, PagedResponse, PageParams } from '../types/common';
import { User } from '../types/user';

export const userApi = {
  getUsers: async (params?: PageParams): Promise<PagedResponse<User>> => {
    const res = await apiClient.get<ApiResponse<PagedResponse<User>>>('/users', { params });
    return res.data.data;
  },
  getUser: async (id: string): Promise<User> => {
    const res = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
    return res.data.data;
  },
  createUser: async (data: Partial<User>): Promise<User> => {
    const res = await apiClient.post<ApiResponse<User>>('/users', data);
    return res.data.data;
  },
  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    const res = await apiClient.put<ApiResponse<User>>(`/users/${id}`, data);
    return res.data.data;
  },
  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};
