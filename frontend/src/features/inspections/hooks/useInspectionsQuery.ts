import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inspectionsService } from '../../../api/inspectionsService';
import { PageParams } from '../../../types/common';

export const inspectionsKeys = {
  all: ['inspections'] as const,
  lists: () => [...inspectionsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...inspectionsKeys.lists(), params] as const,
  details: () => [...inspectionsKeys.all, 'detail'] as const,
  detail: (id: string) => [...inspectionsKeys.details(), id] as const,
};

export function useInspectionsList(params?: PageParams) {
  return useQuery({
    queryKey: inspectionsKeys.list(params),
    queryFn: () => inspectionsService.getAll(params),
  });
}

export function useInspectionDetail(id?: string) {
  return useQuery({
    queryKey: inspectionsKeys.detail(id || ''),
    queryFn: () => inspectionsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateInspection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => inspectionsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: inspectionsKeys.lists() });
    },
  });
}

export function useUpdateInspection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => inspectionsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: inspectionsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: inspectionsKeys.lists() });
    },
  });
}

export function useDeleteInspection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => inspectionsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: inspectionsKeys.lists() });
    },
  });
}
