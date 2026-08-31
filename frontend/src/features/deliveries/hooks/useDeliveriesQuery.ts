import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { deliveriesService } from '../../../api/deliveriesService';
import { PageParams } from '../../../types/common';

export const deliveriesKeys = {
  all: ['deliveries'] as const,
  lists: () => [...deliveriesKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...deliveriesKeys.lists(), params] as const,
  details: () => [...deliveriesKeys.all, 'detail'] as const,
  detail: (id: string) => [...deliveriesKeys.details(), id] as const,
};

export function useDeliveriesList(params?: PageParams) {
  return useQuery({
    queryKey: deliveriesKeys.list(params),
    queryFn: () => deliveriesService.getAll(params),
  });
}

export function useDeliverieDetail(id?: string) {
  return useQuery({
    queryKey: deliveriesKeys.detail(id || ''),
    queryFn: () => deliveriesService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateDeliverie() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => deliveriesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveriesKeys.lists() });
    },
  });
}

export function useUpdateDeliverie() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => deliveriesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: deliveriesKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: deliveriesKeys.lists() });
    },
  });
}

export function useDeleteDeliverie() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deliveriesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveriesKeys.lists() });
    },
  });
}
