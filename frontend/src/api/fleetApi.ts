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
