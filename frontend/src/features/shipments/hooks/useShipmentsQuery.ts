import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { shipmentsService } from '../../../api/shipmentsService';
import { PageParams } from '../../../types/common';

export const shipmentsKeys = {
  all: ['shipments'] as const,
  lists: () => [...shipmentsKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...shipmentsKeys.lists(), params] as const,
  details: () => [...shipmentsKeys.all, 'detail'] as const,
  detail: (id: string) => [...shipmentsKeys.details(), id] as const,
};

export function useShipmentsList(params?: PageParams) {
  return useQuery({
    queryKey: shipmentsKeys.list(params),
    queryFn: () => shipmentsService.getAll(params),
  });
}

export function useShipmentDetail(id?: string) {
  return useQuery({
    queryKey: shipmentsKeys.detail(id || ''),
    queryFn: () => shipmentsService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => shipmentsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.lists() });
    },
  });
}

export function useUpdateShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => shipmentsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.lists() });
    },
  });
}

export function useDeleteShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => shipmentsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.lists() });
    },
  });
}
