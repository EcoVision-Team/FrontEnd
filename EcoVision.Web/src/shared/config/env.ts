export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  grafanaBaseUrl: import.meta.env.VITE_GRAFANA_BASE_URL ?? '/grafana',
  defaultLocale: (import.meta.env.VITE_DEFAULT_LOCALE ?? 'en') as 'en' | 'ar',
  useMocks: (import.meta.env.VITE_USE_MOCKS ?? 'true') === 'true',
  enableWaterModule: (import.meta.env.VITE_ENABLE_WATER_MODULE ?? 'true') === 'true',
  enableCameraModule: (import.meta.env.VITE_ENABLE_CAMERA_MODULE ?? 'true') === 'true',
} as const;
