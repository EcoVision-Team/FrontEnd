import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { EmissionFactor } from '@/shared/types';
import type { EmissionFactorValues } from '../schemas/factorSchema';

export const emissionFactorsApi = {
  async list(): Promise<{ items: EmissionFactor[] }> {
    const { data } = await httpClient.get<{ items: EmissionFactor[] }>(
      API_ENDPOINTS.admin.emissionFactors,
    );
    return data;
  },

  async create(values: EmissionFactorValues): Promise<EmissionFactor> {
    const { data } = await httpClient.post<EmissionFactor>(
      API_ENDPOINTS.admin.emissionFactors,
      values,
    );
    return data;
  },
};
