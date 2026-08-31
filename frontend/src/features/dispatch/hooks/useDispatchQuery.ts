import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { dispatchService } from '../../../api/dispatchService';
import { PageParams } from '../../../types/common';

export const dispatchKeys = {
  all: ['dispatch'] as const,
  lists: () => [...dispatchKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...dispatchKeys.lists(), params] as const,
  details: () => [...dispatchKeys.all, 'detail'] as const,
  detail: (id: string) => [...dispatchKeys.details(), id] as const,
};

export function useDispatchList(params?: PageParams) {
  return useQuery({
    queryKey: dispatchKeys.list(params),
    queryFn: () => dispatchService.getAll(params),
  });
}

export function useDispatchDetail(id?: string) {
  return useQuery({
    queryKey: dispatchKeys.detail(id || ''),
    queryFn: () => dispatchService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateDispatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => dispatchService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.lists() });
    },
  });
}

export function useUpdateDispatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => dispatchService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: dispatchKeys.lists() });
    },
  });
}

export function useDeleteDispatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => dispatchService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.lists() });
    },
  });
}
