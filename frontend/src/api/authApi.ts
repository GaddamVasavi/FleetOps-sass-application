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
