import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supportService } from '../../../api/supportService';
import { PageParams } from '../../../types/common';

export const supportKeys = {
  all: ['support'] as const,
  lists: () => [...supportKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...supportKeys.lists(), params] as const,
  details: () => [...supportKeys.all, 'detail'] as const,
  detail: (id: string) => [...supportKeys.details(), id] as const,
};

export function useSupportList(params?: PageParams) {
  return useQuery({
    queryKey: supportKeys.list(params),
    queryFn: () => supportService.getAll(params),
  });
}

export function useSupportDetail(id?: string) {
  return useQuery({
    queryKey: supportKeys.detail(id || ''),
    queryFn: () => supportService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateSupport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => supportService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: supportKeys.lists() });
    },
  });
}

export function useUpdateSupport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => supportService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: supportKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: supportKeys.lists() });
    },
  });
}

export function useDeleteSupport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => supportService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: supportKeys.lists() });
    },
  });
}
