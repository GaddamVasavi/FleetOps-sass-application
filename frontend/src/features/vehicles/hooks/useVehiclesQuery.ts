import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vehiclesService } from '../../../api/vehiclesService';
import { PageParams } from '../../../types/common';

export const vehiclesKeys = {
  all: ['vehicles'] as const,
  lists: () => [...vehiclesKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...vehiclesKeys.lists(), params] as const,
  details: () => [...vehiclesKeys.all, 'detail'] as const,
  detail: (id: string) => [...vehiclesKeys.details(), id] as const,
};

export function useVehiclesList(params?: PageParams) {
  return useQuery({
    queryKey: vehiclesKeys.list(params),
    queryFn: () => vehiclesService.getAll(params),
  });
}

export function useVehicleDetail(id?: string) {
  return useQuery({
    queryKey: vehiclesKeys.detail(id || ''),
    queryFn: () => vehiclesService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => vehiclesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vehiclesKeys.lists() });
    },
  });
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => vehiclesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: vehiclesKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: vehiclesKeys.lists() });
    },
  });
}

export function useDeleteVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => vehiclesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vehiclesKeys.lists() });
    },
  });
}
