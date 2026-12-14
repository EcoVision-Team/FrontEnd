import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import { env } from '@/shared/config/env';
import { useAuthStore } from '@/shared/hooks/useAuthStore';
import type { ApiError, AuthUser, EmissionFactor, Establishment } from '@/shared/types';
import { API_ENDPOINTS } from './endpoints';
import {
  buildAnalyticsOverview,
  buildDashboardSummary,
  DEFAULT_USER,
  getActiveFactor,
  mockDb,
} from './mockDb';

export function normalizeApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 500;
    const data = error.response?.data as Partial<ApiError> | undefined;
    return {
      status,
      code: data?.code ?? `HTTP_${status}`,
      message: data?.message ?? error.message ?? 'Unexpected request error',
      fieldErrors: data?.fieldErrors,
    };
  }
  return {
    status: 500,
    code: 'UNKNOWN_ERROR',
    message: error instanceof Error ? error.message : 'Unexpected error',
  };
}

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
});

function buildMockResponse<T>(
  config: AxiosRequestConfig,
  data: T,
  status = 200,
): AxiosResponse<T> {
  return {
    data,
    status,
    statusText: 'OK',
    headers: {},
    config: config as InternalAxiosRequestConfig,
  };
}

function rejectMock(
  config: AxiosRequestConfig,
  status: number,
  code: string,
  message: string,
  fieldErrors?: Record<string, string>,
): never {
  throw new AxiosError(
    message,
    code,
    config as InternalAxiosRequestConfig,
    undefined,
    {
      data: { status, code, message, fieldErrors },
      status,
      statusText: code,
      headers: {},
      config: config as InternalAxiosRequestConfig,
    },
  );
}

async function handleMockRequest(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  await new Promise((r) => setTimeout(r, 140));
  const method = (config.method ?? 'get').toLowerCase();
  const url = config.url ?? '';
  const body =
    typeof config.data === 'string'
      ? (JSON.parse(config.data) as Record<string, unknown>)
      : ((config.data ?? {}) as Record<string, unknown>);

  // Auth
  if (method === 'post' && url === API_ENDPOINTS.auth.login) {
    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');
    if (!email || password.length < 6) {
      rejectMock(config, 401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
    }
    const existing = mockDb.users.find((u) => u.email.toLowerCase() === email);
    const user: AuthUser = existing ?? {
      ...DEFAULT_USER,
      email,
      fullName: email.split('@')[0] || 'Campus Admin',
    };
    return buildMockResponse(config, {
      accessToken: 'mock-jwt-access-token',
      refreshToken: 'mock-jwt-refresh-token',
      user,
    });
  }

  if (method === 'post' && url === API_ENDPOINTS.auth.register) {
    const email = String(body.email ?? '').trim().toLowerCase();
    const newUser: AuthUser = {
      id: `usr-${Date.now()}`,
      fullName: String(body.fullName ?? 'New Admin'),
      email,
      phone: String(body.phone ?? ''),
      role: 'Admin',
      emailVerified: false,
      hasEstablishment: false,
    };
    mockDb.users.push(newUser);
    return buildMockResponse(config, {
      accessToken: 'mock-jwt-access-token',
      refreshToken: 'mock-jwt-refresh-token',
      user: newUser,
    });
  }

  if (method === 'post' && url === API_ENDPOINTS.auth.verifyEmail) {
    const code = String(body.code ?? '').trim();
    if (code.length < 5) {
      rejectMock(config, 422, 'INVALID_CODE', 'Please enter the 5-digit verification code.', {
        code: 'Enter all 5 digits from your verification email.',
      });
    }
    return buildMockResponse(config, { verified: true });
  }

  if (method === 'post' && url === API_ENDPOINTS.auth.passwordResetRequest) {
    return buildMockResponse(config, { sent: true });
  }

  if (method === 'post' && url === API_ENDPOINTS.auth.refresh) {
    return buildMockResponse(config, { accessToken: 'refreshed-mock-jwt-token' });
  }

  if (method === 'post' && url === API_ENDPOINTS.auth.logout) {
    return buildMockResponse(config, { success: true });
  }

  // Establishment
  if (method === 'get' && url === API_ENDPOINTS.admin.establishment) {
    return buildMockResponse(config, mockDb.establishment);
  }

  if (
    (method === 'post' || method === 'put') &&
    url === API_ENDPOINTS.admin.establishment
  ) {
    const updated: Establishment = {
      ...mockDb.establishment,
      name: String(body.name ?? mockDb.establishment.name),
      type: String(body.type ?? mockDb.establishment.type),
      city: String(body.city ?? mockDb.establishment.city),
      areaM2: Number(body.areaM2 ?? mockDb.establishment.areaM2),
      occupants: Number(body.occupants ?? mockDb.establishment.occupants),
      cameraModuleEnabled:
        body.cameraModuleEnabled !== undefined
          ? Boolean(body.cameraModuleEnabled)
          : mockDb.establishment.cameraModuleEnabled,
    };
    mockDb.establishment = updated;
    return buildMockResponse(config, updated);
  }

  // Analytics & Dashboard
  if (method === 'get' && url === API_ENDPOINTS.admin.analytics) {
    const period = String((config.params as Record<string, unknown> | undefined)?.period ?? 'month');
    return buildMockResponse(config, {
      dashboard: buildDashboardSummary(),
      analytics: buildAnalyticsOverview(period),
      activeElectricityFactor: getActiveFactor('electricity'),
      activeWaterFactor: getActiveFactor('water'),
    });
  }

  // Meter readings
  if (method === 'get' && url === API_ENDPOINTS.admin.meterReadings) {
    return buildMockResponse(config, {
      items: mockDb.meterReadings,
      activeFactor: getActiveFactor('electricity'),
    });
  }

  if (method === 'post' && url === API_ENDPOINTS.admin.meterReadings) {
    const date = String(body.date ?? '');
    const meterKwh = Number(body.meterKwh ?? 0);
    const zone = String(body.zone ?? 'Main Campus');
    const notes = body.notes ? String(body.notes) : undefined;

    if (mockDb.meterReadings.some((r) => r.date === date && r.zone === zone)) {
      rejectMock(config, 409, 'DUPLICATE_READING', 'A reading for this date and zone already exists.', {
        date: 'A reading already exists for this date and zone.',
      });
    }

    const latest = mockDb.meterReadings[0];
    if (latest && meterKwh < latest.meterKwh) {
      rejectMock(
        config,
        422,
        'NEGATIVE_DELTA',
        `Reading (${meterKwh}) cannot be less than previous reading (${latest.meterKwh} kWh).`,
        {
          meterKwh: `Must be greater than or equal to previous reading (${latest.meterKwh} kWh).`,
        },
      );
    }

    const deltaKwh = latest ? meterKwh - latest.meterKwh : meterKwh;
    const factor = getActiveFactor('electricity');
    const created = {
      id: `mr-${Date.now()}`,
      date,
      meterKwh,
      deltaKwh,
      kgCo2e: Number((deltaKwh * factor).toFixed(2)),
      zone,
      notes,
      status: 'on_track' as const,
    };
    mockDb.meterReadings = [created, ...mockDb.meterReadings].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
    return buildMockResponse(config, created, 201);
  }

  // Utility bills
  if (method === 'get' && url === API_ENDPOINTS.admin.utilityBills) {
    return buildMockResponse(config, { items: mockDb.utilityBills });
  }

  if (method === 'post' && url === API_ENDPOINTS.admin.utilityBills) {
    const isFormData = typeof FormData !== 'undefined' && config.data instanceof FormData;
    const utility = String(
      isFormData ? (config.data as FormData).get('utility') : body.utility ?? 'electricity',
    ) as 'electricity' | 'water';
    const billingMonth = String(
      isFormData ? (config.data as FormData).get('billingMonth') : body.billingMonth ?? '',
    );
    const totalUsage = Number(
      isFormData ? (config.data as FormData).get('totalUsage') : body.totalUsage ?? 0,
    );
    const amountEgp = Number(
      isFormData ? (config.data as FormData).get('amountEgp') : body.amountEgp ?? 0,
    );
    const receipt = isFormData ? (config.data as FormData).get('receipt') : null;
    const receiptFileName =
      receipt instanceof File ? receipt.name : body.receiptFileName ? String(body.receiptFileName) : undefined;

    if (
      mockDb.utilityBills.some(
        (b) => b.utility === utility && b.billingMonth === billingMonth,
      )
    ) {
      rejectMock(config, 409, 'DUPLICATE_BILL', 'A bill for this month already exists.', {
        billingMonth: 'A bill for this month has already been uploaded.',
      });
    }

    const factor = getActiveFactor(utility);
    const created = {
      id: `bill-${Date.now()}`,
      utility,
      billingMonth,
      totalUsage,
      amountEgp,
      kgCo2e: Number((totalUsage * factor).toFixed(2)),
      receiptFileName,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    mockDb.utilityBills = [created, ...mockDb.utilityBills];
    return buildMockResponse(config, created, 201);
  }

  // Water entries
  if (method === 'get' && url === API_ENDPOINTS.admin.waterEntries) {
    return buildMockResponse(config, {
      items: mockDb.waterEntries,
      activeFactor: getActiveFactor('water'),
    });
  }

  if (method === 'post' && url === API_ENDPOINTS.admin.waterEntries) {
    const date = String(body.date ?? '');
    const cubicMeters = Number(body.cubicMeters ?? 0);
    if (mockDb.waterEntries.some((w) => w.date === date)) {
      rejectMock(config, 409, 'DUPLICATE_ENTRY', 'Water entry for this date already exists.', {
        date: 'An entry already exists for this date.',
      });
    }
    const created = {
      id: `we-${Date.now()}`,
      date,
      cubicMeters,
      kgCo2e: Number((cubicMeters * getActiveFactor('water')).toFixed(2)),
      zone: String(body.zone ?? 'Main Campus'),
    };
    mockDb.waterEntries = [created, ...mockDb.waterEntries].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
    return buildMockResponse(config, created, 201);
  }

  // Emission factors
  if (method === 'get' && url === API_ENDPOINTS.admin.emissionFactors) {
    return buildMockResponse(config, { items: mockDb.emissionFactors });
  }

  if (method === 'post' && url === API_ENDPOINTS.admin.emissionFactors) {
    const utility = String(body.utility ?? 'electricity') as EmissionFactor['utility'];
    const existingForUtility = mockDb.emissionFactors.filter((f) => f.utility === utility);
    const nextVersion =
      existingForUtility.reduce((max, f) => Math.max(max, f.version), 0) + 1;

    mockDb.emissionFactors = mockDb.emissionFactors.map((f) =>
      f.utility === utility && f.status === 'active'
        ? { ...f, status: 'archived' }
        : f,
    );

    const created: EmissionFactor = {
      id: `ef-${Date.now()}`,
      utility,
      name: String(body.name ?? `${utility} factor v${nextVersion}`),
      value: Number(body.value ?? 0.447),
      unit: String(body.unit ?? 'kg CO2e / kWh'),
      version: nextVersion,
      effectiveFrom: String(body.effectiveFrom ?? new Date().toISOString().slice(0, 10)),
      source: String(body.source ?? 'Admin update'),
      status: 'active',
    };
    mockDb.emissionFactors = [created, ...mockDb.emissionFactors];
    return buildMockResponse(config, created, 201);
  }

  return buildMockResponse(config, {});
}

httpClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

if (env.useMocks) {
  httpClient.defaults.adapter = async (config) => handleMockRequest(config);
}

let refreshPromise: Promise<string | null> | null = null;

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as
      | (AxiosRequestConfig & { _retry?: boolean })
      | undefined;
    const status = error.response?.status;

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !String(originalRequest.url ?? '').includes('/auth/login') &&
      !String(originalRequest.url ?? '').includes('/auth/refresh')
    ) {
      originalRequest._retry = true;
      const { refreshToken, setAccessToken, clearSession } = useAuthStore.getState();
      if (!refreshToken) {
        clearSession('Your session has expired. Please sign in again.');
        return Promise.reject(normalizeApiError(error));
      }

      if (!refreshPromise) {
        refreshPromise = httpClient
          .post<{ accessToken: string }>(API_ENDPOINTS.auth.refresh, { refreshToken })
          .then((res) => {
            setAccessToken(res.data.accessToken);
            return res.data.accessToken;
          })
          .catch(() => {
            clearSession('Your session has expired. Please sign in again.');
            return null;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;
      if (newToken) {
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newToken}`,
        };
        return httpClient(originalRequest);
      }
    }

    if (status === 403 && typeof window !== 'undefined') {
      window.location.assign('/forbidden');
    }

    return Promise.reject(normalizeApiError(error));
  },
);
