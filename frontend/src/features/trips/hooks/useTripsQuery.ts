import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tripsService } from '../../../api/tripsService';
import { PageParams } from '../../../types/common';

export const tripsKeys = {
  all: ['trips'] as const,
  lists: () => [...tripsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...tripsKeys.lists(), params] as const,
  details: () => [...tripsKeys.all, 'detail'] as const,
  detail: (id: string) => [...tripsKeys.details(), id] as const,
};

export function useTripsList(params?: PageParams) {
  return useQuery({
    queryKey: tripsKeys.list(params),
    queryFn: () => tripsService.getAll(params),
  });
}

export function useTripDetail(id?: string) {
  return useQuery({
    queryKey: tripsKeys.detail(id || ''),
    queryFn: () => tripsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => tripsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tripsKeys.lists() });
    },
  });
}

export function useUpdateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => tripsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: tripsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: tripsKeys.lists() });
    },
  });
}

export function useDeleteTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tripsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tripsKeys.lists() });
    },
  });
}
