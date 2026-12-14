import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../api/analyticsApi';

export function useAnalyticsQuery(period: string) {
  return useQuery({
    queryKey: ['analytics', 'overview', { period }],
    queryFn: () => analyticsApi.getAnalytics(period),
    staleTime: 60_000,
  });
}
