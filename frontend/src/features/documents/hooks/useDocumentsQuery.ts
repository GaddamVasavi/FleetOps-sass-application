import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { documentsService } from '../../../api/documentsService';
import { PageParams } from '../../../types/common';

export const documentsKeys = {
  all: ['documents'] as const,
  lists: () => [...documentsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...documentsKeys.lists(), params] as const,
  details: () => [...documentsKeys.all, 'detail'] as const,
  detail: (id: string) => [...documentsKeys.details(), id] as const,
};

export function useDocumentsList(params?: PageParams) {
  return useQuery({
    queryKey: documentsKeys.list(params),
    queryFn: () => documentsService.getAll(params),
  });
}

export function useDocumentDetail(id?: string) {
  return useQuery({
    queryKey: documentsKeys.detail(id || ''),
    queryFn: () => documentsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => documentsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentsKeys.lists() });
    },
  });
}

export function useUpdateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => documentsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: documentsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: documentsKeys.lists() });
    },
  });
}

export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => documentsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentsKeys.lists() });
    },
  });
}
