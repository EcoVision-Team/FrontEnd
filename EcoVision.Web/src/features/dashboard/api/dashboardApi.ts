import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { AnalyticsOverview, DashboardSummary } from '@/shared/types';

export interface AnalyticsBundleResponse {
  dashboard: DashboardSummary;
  analytics: AnalyticsOverview;
  activeElectricityFactor: number;
  activeWaterFactor: number;
}

export const dashboardApi = {
  async getSummary(params?: { from?: string; to?: string }): Promise<AnalyticsBundleResponse> {
    const { data } = await httpClient.get<AnalyticsBundleResponse>(
      API_ENDPOINTS.admin.analytics,
      { params },
    );
    return data;
  },
};
