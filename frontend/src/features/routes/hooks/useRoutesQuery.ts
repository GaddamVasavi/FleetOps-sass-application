import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { routesService } from '../../../api/routesService';
import { PageParams } from '../../../types/common';

export const routesKeys = {
  all: ['routes'] as const,
  lists: () => [...routesKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...routesKeys.lists(), params] as const,
  details: () => [...routesKeys.all, 'detail'] as const,
  detail: (id: string) => [...routesKeys.details(), id] as const,
};

export function useRoutesList(params?: PageParams) {
  return useQuery({
    queryKey: routesKeys.list(params),
    queryFn: () => routesService.getAll(params),
  });
}

export function useRouteDetail(id?: string) {
  return useQuery({
    queryKey: routesKeys.detail(id || ''),
    queryFn: () => routesService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => routesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: routesKeys.lists() });
    },
  });
}

export function useUpdateRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => routesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: routesKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: routesKeys.lists() });
    },
  });
}

export function useDeleteRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => routesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: routesKeys.lists() });
    },
  });
}
