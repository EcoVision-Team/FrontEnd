import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { AnalyticsOverview } from '@/shared/types';

export const analyticsApi = {
  async getAnalytics(period: string): Promise<{ analytics: AnalyticsOverview }> {
    const { data } = await httpClient.get<{ analytics: AnalyticsOverview }>(
      API_ENDPOINTS.admin.analytics,
      { params: { period } },
    );
    return data;
  },
};
