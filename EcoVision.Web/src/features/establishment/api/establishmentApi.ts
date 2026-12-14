import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { Establishment } from '@/shared/types';
import type { EstablishmentValues } from '../schemas/establishmentSchema';

export const establishmentApi = {
  async get(): Promise<Establishment> {
    const { data } = await httpClient.get<Establishment>(API_ENDPOINTS.admin.establishment);
    return data;
  },

  async save(values: EstablishmentValues & { cameraModuleEnabled?: boolean }): Promise<Establishment> {
    const { data } = await httpClient.post<Establishment>(
      API_ENDPOINTS.admin.establishment,
      values,
    );
    return data;
  },
};
