import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tenantService } from '../../../api/tenantService';
import { PageParams } from '../../../types/common';

export const tenantKeys = {
  all: ['tenant'] as const,
  lists: () => [...tenantKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...tenantKeys.lists(), params] as const,
  details: () => [...tenantKeys.all, 'detail'] as const,
  detail: (id: string) => [...tenantKeys.details(), id] as const,
};

export function useTenantList(params?: PageParams) {
  return useQuery({
    queryKey: tenantKeys.list(params),
    queryFn: () => tenantService.getAll(params),
  });
}

export function useTenantDetail(id?: string) {
  return useQuery({
    queryKey: tenantKeys.detail(id || ''),
    queryFn: () => tenantService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => tenantService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.lists() });
    },
  });
}

export function useUpdateTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => tenantService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: tenantKeys.lists() });
    },
  });
}

export function useDeleteTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tenantService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.lists() });
    },
  });
}
