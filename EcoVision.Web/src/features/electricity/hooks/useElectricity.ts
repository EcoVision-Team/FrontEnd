import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { electricityApi } from '../api/electricityApi';
import type { MeterReadingValues, UtilityBillValues } from '../schemas/electricitySchemas';

export function useMeterReadingsQuery() {
  return useQuery({
    queryKey: ['electricity', 'readings'],
    queryFn: () => electricityApi.getReadings(),
    staleTime: 60_000,
  });
}

export function useUtilityBillsQuery() {
  return useQuery({
    queryKey: ['electricity', 'bills'],
    queryFn: () => electricityApi.getBills(),
    staleTime: 60_000,
  });
}

export function useCreateMeterReadingMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: MeterReadingValues) => electricityApi.createReading(values),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['electricity'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useCreateUtilityBillMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (
      values: UtilityBillValues & { utility?: 'electricity' | 'water'; receipt?: File | null },
    ) => electricityApi.createBill(values),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['electricity'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}
