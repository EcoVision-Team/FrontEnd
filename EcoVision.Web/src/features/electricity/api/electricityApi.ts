import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { MeterReading, UtilityBill } from '@/shared/types';
import type { MeterReadingValues, UtilityBillValues } from '../schemas/electricitySchemas';

export const electricityApi = {
  async getReadings(): Promise<{ items: MeterReading[]; activeFactor: number }> {
    const { data } = await httpClient.get<{ items: MeterReading[]; activeFactor: number }>(
      API_ENDPOINTS.admin.meterReadings,
    );
    return data;
  },

  async createReading(values: MeterReadingValues): Promise<MeterReading> {
    const { data } = await httpClient.post<MeterReading>(
      API_ENDPOINTS.admin.meterReadings,
      values,
    );
    return data;
  },

  async getBills(): Promise<{ items: UtilityBill[] }> {
    const { data } = await httpClient.get<{ items: UtilityBill[] }>(
      API_ENDPOINTS.admin.utilityBills,
    );
    return data;
  },

  async createBill(
    values: UtilityBillValues & { utility?: 'electricity' | 'water'; receipt?: File | null },
  ): Promise<UtilityBill> {
    const formData = new FormData();
    formData.append('utility', values.utility ?? 'electricity');
    formData.append('billingMonth', values.billingMonth);
    formData.append('totalUsage', String(values.totalUsage));
    formData.append('amountEgp', String(values.amountEgp));
    if (values.receipt) {
      formData.append('receipt', values.receipt);
    }
    const { data } = await httpClient.post<UtilityBill>(
      API_ENDPOINTS.admin.utilityBills,
      formData,
    );
    return data;
  },
};
