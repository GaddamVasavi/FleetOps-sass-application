import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { incidentsService } from '../../../api/incidentsService';
import { PageParams } from '../../../types/common';

export const incidentsKeys = {
  all: ['incidents'] as const,
  lists: () => [...incidentsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...incidentsKeys.lists(), params] as const,
  details: () => [...incidentsKeys.all, 'detail'] as const,
  detail: (id: string) => [...incidentsKeys.details(), id] as const,
};

export function useIncidentsList(params?: PageParams) {
  return useQuery({
    queryKey: incidentsKeys.list(params),
    queryFn: () => incidentsService.getAll(params),
  });
}

export function useIncidentDetail(id?: string) {
  return useQuery({
    queryKey: incidentsKeys.detail(id || ''),
    queryFn: () => incidentsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateIncident() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => incidentsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: incidentsKeys.lists() });
    },
  });
}

export function useUpdateIncident() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => incidentsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: incidentsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: incidentsKeys.lists() });
    },
  });
}

export function useDeleteIncident() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => incidentsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: incidentsKeys.lists() });
    },
  });
}
