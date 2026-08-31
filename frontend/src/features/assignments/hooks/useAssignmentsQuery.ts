import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { assignmentsService } from '../../../api/assignmentsService';
import { PageParams } from '../../../types/common';

export const assignmentsKeys = {
  all: ['assignments'] as const,
  lists: () => [...assignmentsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...assignmentsKeys.lists(), params] as const,
  details: () => [...assignmentsKeys.all, 'detail'] as const,
  detail: (id: string) => [...assignmentsKeys.details(), id] as const,
};

export function useAssignmentsList(params?: PageParams) {
  return useQuery({
    queryKey: assignmentsKeys.list(params),
    queryFn: () => assignmentsService.getAll(params),
  });
}

export function useAssignmentDetail(id?: string) {
  return useQuery({
    queryKey: assignmentsKeys.detail(id || ''),
    queryFn: () => assignmentsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateAssignment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => assignmentsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: assignmentsKeys.lists() });
    },
  });
}

export function useUpdateAssignment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => assignmentsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: assignmentsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: assignmentsKeys.lists() });
    },
  });
}

export function useDeleteAssignment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => assignmentsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: assignmentsKeys.lists() });
    },
  });
}
