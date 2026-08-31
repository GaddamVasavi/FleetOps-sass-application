import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../../../api/authService';
import { PageParams } from '../../../types/common';

export const authKeys = {
  all: ['auth'] as const,
  lists: () => [...authKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...authKeys.lists(), params] as const,
  details: () => [...authKeys.all, 'detail'] as const,
  detail: (id: string) => [...authKeys.details(), id] as const,
};

export function useAuthList(params?: PageParams) {
  return useQuery({
    queryKey: authKeys.list(params),
    queryFn: () => authService.getAll(params),
  });
}

export function useAuthDetail(id?: string) {
  return useQuery({
    queryKey: authKeys.detail(id || ''),
    queryFn: () => authService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateAuth() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => authService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.lists() });
    },
  });
}

export function useUpdateAuth() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => authService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: authKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: authKeys.lists() });
    },
  });
}

export function useDeleteAuth() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => authService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.lists() });
    },
  });
}
