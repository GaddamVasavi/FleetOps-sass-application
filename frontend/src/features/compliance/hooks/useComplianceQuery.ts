import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { complianceService } from '../../../api/complianceService';
import { PageParams } from '../../../types/common';

export const complianceKeys = {
  all: ['compliance'] as const,
  lists: () => [...complianceKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...complianceKeys.lists(), params] as const,
  details: () => [...complianceKeys.all, 'detail'] as const,
  detail: (id: string) => [...complianceKeys.details(), id] as const,
};

export function useComplianceList(params?: PageParams) {
  return useQuery({
    queryKey: complianceKeys.list(params),
    queryFn: () => complianceService.getAll(params),
  });
}

export function useComplianceDetail(id?: string) {
  return useQuery({
    queryKey: complianceKeys.detail(id || ''),
    queryFn: () => complianceService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateCompliance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => complianceService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: complianceKeys.lists() });
    },
  });
}

export function useUpdateCompliance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => complianceService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: complianceKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: complianceKeys.lists() });
    },
  });
}

export function useDeleteCompliance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => complianceService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: complianceKeys.lists() });
    },
  });
}
