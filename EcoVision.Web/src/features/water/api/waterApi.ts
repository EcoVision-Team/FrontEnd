import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { WaterEntry } from '@/shared/types';
import type { WaterEntryValues } from '../schemas/waterSchema';

export const waterApi = {
  async getEntries(): Promise<{ items: WaterEntry[]; activeFactor: number }> {
    const { data } = await httpClient.get<{ items: WaterEntry[]; activeFactor: number }>(
      API_ENDPOINTS.admin.waterEntries,
    );
    return data;
  },

  async createEntry(values: WaterEntryValues): Promise<WaterEntry> {
    const { data } = await httpClient.post<WaterEntry>(
      API_ENDPOINTS.admin.waterEntries,
      values,
    );
    return data;
  },
};
