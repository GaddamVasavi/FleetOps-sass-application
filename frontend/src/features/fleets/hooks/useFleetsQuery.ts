import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fleetsService } from '../../../api/fleetsService';
import { PageParams } from '../../../types/common';

export const fleetsKeys = {
  all: ['fleets'] as const,
  lists: () => [...fleetsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...fleetsKeys.lists(), params] as const,
  details: () => [...fleetsKeys.all, 'detail'] as const,
  detail: (id: string) => [...fleetsKeys.details(), id] as const,
};

export function useFleetsList(params?: PageParams) {
  return useQuery({
    queryKey: fleetsKeys.list(params),
    queryFn: () => fleetsService.getAll(params),
  });
}

export function useFleetDetail(id?: string) {
  return useQuery({
    queryKey: fleetsKeys.detail(id || ''),
    queryFn: () => fleetsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateFleet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => fleetsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: fleetsKeys.lists() });
    },
  });
}

export function useUpdateFleet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => fleetsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: fleetsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: fleetsKeys.lists() });
    },
  });
}

export function useDeleteFleet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => fleetsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: fleetsKeys.lists() });
    },
  });
}
