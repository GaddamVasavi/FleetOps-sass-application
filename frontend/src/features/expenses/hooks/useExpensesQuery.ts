import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { expensesService } from '../../../api/expensesService';
import { PageParams } from '../../../types/common';

export const expensesKeys = {
  all: ['expenses'] as const,
  lists: () => [...expensesKeys.all, 'list'] as const,
  list: (params?: PageParams) => [...expensesKeys.lists(), params] as const,
  details: () => [...expensesKeys.all, 'detail'] as const,
  detail: (id: string) => [...expensesKeys.details(), id] as const,
};

export function useExpensesList(params?: PageParams) {
  return useQuery({
    queryKey: expensesKeys.list(params),
    queryFn: () => expensesService.getAll(params),
  });
}

export function useExpenseDetail(id?: string) {
  return useQuery({
    queryKey: expensesKeys.detail(id || ''),
    queryFn: () => expensesService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => expensesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: expensesKeys.lists() });
    },
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => expensesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: expensesKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: expensesKeys.lists() });
    },
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => expensesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: expensesKeys.lists() });
    },
  });
}
