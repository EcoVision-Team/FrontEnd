import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../api/dashboardApi';

export function useDashboardQuery(filters?: { from?: string; to?: string }) {
  return useQuery({
    queryKey: ['dashboard', 'summary', filters ?? {}],
    queryFn: () => dashboardApi.getSummary(filters),
    staleTime: 60_000,
  });
}
