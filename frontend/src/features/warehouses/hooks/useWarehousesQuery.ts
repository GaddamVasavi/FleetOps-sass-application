import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { warehousesService } from '../../../api/warehousesService';
import { PageParams } from '../../../types/common';

export const warehousesKeys = {
  all: ['warehouses'] as const,
  lists: () => [...warehousesKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...warehousesKeys.lists(), params] as const,
  details: () => [...warehousesKeys.all, 'detail'] as const,
  detail: (id: string) => [...warehousesKeys.details(), id] as const,
};

export function useWarehousesList(params?: PageParams) {
  return useQuery({
    queryKey: warehousesKeys.list(params),
    queryFn: () => warehousesService.getAll(params),
  });
}

export function useWarehouseDetail(id?: string) {
  return useQuery({
    queryKey: warehousesKeys.detail(id || ''),
    queryFn: () => warehousesService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateWarehouse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => warehousesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: warehousesKeys.lists() });
    },
  });
}

export function useUpdateWarehouse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => warehousesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: warehousesKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: warehousesKeys.lists() });
    },
  });
}

export function useDeleteWarehouse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => warehousesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: warehousesKeys.lists() });
    },
  });
}
