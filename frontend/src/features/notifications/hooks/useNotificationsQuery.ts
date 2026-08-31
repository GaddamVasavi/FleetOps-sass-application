import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsService } from '../../../api/notificationsService';
import { PageParams } from '../../../types/common';

export const notificationsKeys = {
  all: ['notifications'] as const,
  lists: () => [...notificationsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...notificationsKeys.lists(), params] as const,
  details: () => [...notificationsKeys.all, 'detail'] as const,
  detail: (id: string) => [...notificationsKeys.details(), id] as const,
};

export function useNotificationsList(params?: PageParams) {
  return useQuery({
    queryKey: notificationsKeys.list(params),
    queryFn: () => notificationsService.getAll(params),
  });
}

export function useNotificationDetail(id?: string) {
  return useQuery({
    queryKey: notificationsKeys.detail(id || ''),
    queryFn: () => notificationsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateNotification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => notificationsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationsKeys.lists() });
    },
  });
}

export function useUpdateNotification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => notificationsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: notificationsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: notificationsKeys.lists() });
    },
  });
}

export function useDeleteNotification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationsKeys.lists() });
    },
  });
}
