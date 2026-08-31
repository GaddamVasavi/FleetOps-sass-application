import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { driversService } from '../../../api/driversService';
import { PageParams } from '../../../types/common';

export const driversKeys = {
  all: ['drivers'] as const,
  lists: () => [...driversKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...driversKeys.lists(), params] as const,
  details: () => [...driversKeys.all, 'detail'] as const,
  detail: (id: string) => [...driversKeys.details(), id] as const,
};

export function useDriversList(params?: PageParams) {
  return useQuery({
    queryKey: driversKeys.list(params),
    queryFn: () => driversService.getAll(params),
  });
}

export function useDriverDetail(id?: string) {
  return useQuery({
    queryKey: driversKeys.detail(id || ''),
    queryFn: () => driversService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateDriver() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => driversService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: driversKeys.lists() });
    },
  });
}

export function useUpdateDriver() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => driversService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: driversKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: driversKeys.lists() });
    },
  });
}

export function useDeleteDriver() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => driversService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: driversKeys.lists() });
    },
  });
}
