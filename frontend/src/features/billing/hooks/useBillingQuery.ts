import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { billingService } from '../../../api/billingService';
import { PageParams } from '../../../types/common';

export const billingKeys = {
  all: ['billing'] as const,
  lists: () => [...billingKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...billingKeys.lists(), params] as const,
  details: () => [...billingKeys.all, 'detail'] as const,
  detail: (id: string) => [...billingKeys.details(), id] as const,
};

export function useBillingList(params?: PageParams) {
  return useQuery({
    queryKey: billingKeys.list(params),
    queryFn: () => billingService.getAll(params),
  });
}

export function useBillingDetail(id?: string) {
  return useQuery({
    queryKey: billingKeys.detail(id || ''),
    queryFn: () => billingService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateBilling() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => billingService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.lists() });
    },
  });
}

export function useUpdateBilling() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => billingService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: billingKeys.lists() });
    },
  });
}

export function useDeleteBilling() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => billingService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.lists() });
    },
  });
}
