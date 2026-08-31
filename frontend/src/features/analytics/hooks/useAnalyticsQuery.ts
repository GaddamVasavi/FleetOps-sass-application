import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { analyticsService } from '../../../api/analyticsService';
import { PageParams } from '../../../types/common';

export const analyticsKeys = {
  all: ['analytics'] as const,
  lists: () => [...analyticsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...analyticsKeys.lists(), params] as const,
  details: () => [...analyticsKeys.all, 'detail'] as const,
  detail: (id: string) => [...analyticsKeys.details(), id] as const,
};

export function useAnalyticsList(params?: PageParams) {
  return useQuery({
    queryKey: analyticsKeys.list(params),
    queryFn: () => analyticsService.getAll(params),
  });
}

export function useAnalyticDetail(id?: string) {
  return useQuery({
    queryKey: analyticsKeys.detail(id || ''),
    queryFn: () => analyticsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateAnalytic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => analyticsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.lists() });
    },
  });
}

export function useUpdateAnalytic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => analyticsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: analyticsKeys.lists() });
    },
  });
}

export function useDeleteAnalytic() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => analyticsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.lists() });
    },
  });
}
