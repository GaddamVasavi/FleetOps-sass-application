import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reportingService } from '../../../api/reportingService';
import { PageParams } from '../../../types/common';

export const reportingKeys = {
  all: ['reporting'] as const,
  lists: () => [...reportingKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...reportingKeys.lists(), params] as const,
  details: () => [...reportingKeys.all, 'detail'] as const,
  detail: (id: string) => [...reportingKeys.details(), id] as const,
};

export function useReportingList(params?: PageParams) {
  return useQuery({
    queryKey: reportingKeys.list(params),
    queryFn: () => reportingService.getAll(params),
  });
}

export function useReportingDetail(id?: string) {
  return useQuery({
    queryKey: reportingKeys.detail(id || ''),
    queryFn: () => reportingService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateReporting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => reportingService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.lists() });
    },
  });
}

export function useUpdateReporting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => reportingService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.lists() });
    },
  });
}

export function useDeleteReporting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => reportingService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.lists() });
    },
  });
}
