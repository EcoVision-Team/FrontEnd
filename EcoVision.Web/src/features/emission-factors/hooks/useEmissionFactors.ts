import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { emissionFactorsApi } from '../api/factorsApi';
import type { EmissionFactorValues } from '../schemas/factorSchema';

export function useEmissionFactorsQuery() {
  return useQuery({
    queryKey: ['emission-factors', 'list'],
    queryFn: () => emissionFactorsApi.list(),
    staleTime: 60_000,
  });
}

export function useCreateEmissionFactorMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: EmissionFactorValues) => emissionFactorsApi.create(values),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['emission-factors'] });
      void queryClient.invalidateQueries({ queryKey: ['electricity'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}
