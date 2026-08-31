import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersService } from '../../../api/ordersService';
import { PageParams } from '../../../types/common';

export const ordersKeys = {
  all: ['orders'] as const,
  lists: () => [...ordersKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...ordersKeys.lists(), params] as const,
  details: () => [...ordersKeys.all, 'detail'] as const,
  detail: (id: string) => [...ordersKeys.details(), id] as const,
};

export function useOrdersList(params?: PageParams) {
  return useQuery({
    queryKey: ordersKeys.list(params),
    queryFn: () => ordersService.getAll(params),
  });
}

export function useOrderDetail(id?: string) {
  return useQuery({
    queryKey: ordersKeys.detail(id || ''),
    queryFn: () => ordersService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => ordersService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ordersKeys.lists() });
    },
  });
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => ordersService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ordersKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: ordersKeys.lists() });
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ordersService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ordersKeys.lists() });
    },
  });
}
