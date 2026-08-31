import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { auditService } from '../../../api/auditService';
import { PageParams } from '../../../types/common';

export const auditKeys = {
  all: ['audit'] as const,
  lists: () => [...auditKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...auditKeys.lists(), params] as const,
  details: () => [...auditKeys.all, 'detail'] as const,
  detail: (id: string) => [...auditKeys.details(), id] as const,
};

export function useAuditList(params?: PageParams) {
  return useQuery({
    queryKey: auditKeys.list(params),
    queryFn: () => auditService.getAll(params),
  });
}

export function useAuditDetail(id?: string) {
  return useQuery({
    queryKey: auditKeys.detail(id || ''),
    queryFn: () => auditService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateAudit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => auditService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.lists() });
    },
  });
}

export function useUpdateAudit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => auditService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.lists() });
    },
  });
}

export function useDeleteAudit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => auditService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.lists() });
    },
  });
}
