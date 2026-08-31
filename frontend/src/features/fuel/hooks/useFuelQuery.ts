import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fuelService } from '../../../api/fuelService';
import { PageParams } from '../../../types/common';

export const fuelKeys = {
  all: ['fuel'] as const,
  lists: () => [...fuelKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...fuelKeys.lists(), params] as const,
  details: () => [...fuelKeys.all, 'detail'] as const,
  detail: (id: string) => [...fuelKeys.details(), id] as const,
};

export function useFuelList(params?: PageParams) {
  return useQuery({
    queryKey: fuelKeys.list(params),
    queryFn: () => fuelService.getAll(params),
  });
}

export function useFuelDetail(id?: string) {
  return useQuery({
    queryKey: fuelKeys.detail(id || ''),
    queryFn: () => fuelService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateFuel() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => fuelService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: fuelKeys.lists() });
    },
  });
}

export function useUpdateFuel() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => fuelService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: fuelKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: fuelKeys.lists() });
    },
  });
}

export function useDeleteFuel() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => fuelService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: fuelKeys.lists() });
    },
  });
}
