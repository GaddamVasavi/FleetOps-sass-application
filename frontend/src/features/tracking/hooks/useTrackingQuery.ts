import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { trackingService } from '../../../api/trackingService';
import { PageParams } from '../../../types/common';

export const trackingKeys = {
  all: ['tracking'] as const,
  lists: () => [...trackingKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...trackingKeys.lists(), params] as const,
  details: () => [...trackingKeys.all, 'detail'] as const,
  detail: (id: string) => [...trackingKeys.details(), id] as const,
};

export function useTrackingList(params?: PageParams) {
  return useQuery({
    queryKey: trackingKeys.list(params),
    queryFn: () => trackingService.getAll(params),
  });
}

export function useTrackingDetail(id?: string) {
  return useQuery({
    queryKey: trackingKeys.detail(id || ''),
    queryFn: () => trackingService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateTracking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => trackingService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: trackingKeys.lists() });
    },
  });
}

export function useUpdateTracking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => trackingService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: trackingKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: trackingKeys.lists() });
    },
  });
}

export function useDeleteTracking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => trackingService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: trackingKeys.lists() });
    },
  });
}
