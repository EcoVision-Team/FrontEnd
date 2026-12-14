import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { waterApi } from '../api/waterApi';
import type { WaterEntryValues } from '../schemas/waterSchema';

export function useWaterEntriesQuery() {
  return useQuery({
    queryKey: ['water', 'entries'],
    queryFn: () => waterApi.getEntries(),
    staleTime: 60_000,
  });
}

export function useCreateWaterEntryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: WaterEntryValues) => waterApi.createEntry(values),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['water'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}
