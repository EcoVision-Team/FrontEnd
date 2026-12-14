import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/shared/hooks/useAuthStore';
import { establishmentApi } from '../api/establishmentApi';
import type { EstablishmentValues } from '../schemas/establishmentSchema';

export function useEstablishmentQuery() {
  return useQuery({
    queryKey: ['establishment', 'profile'],
    queryFn: () => establishmentApi.get(),
    staleTime: 60_000,
  });
}

export function useSaveEstablishmentMutation() {
  const queryClient = useQueryClient();
  const updateUser = useAuthStore((s) => s.updateUser);

  return useMutation({
    mutationFn: (values: EstablishmentValues & { cameraModuleEnabled?: boolean }) =>
      establishmentApi.save(values),
    onSuccess: (data) => {
      updateUser({
        hasEstablishment: true,
        establishmentName: data.name,
      });
      void queryClient.invalidateQueries({ queryKey: ['establishment'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}
