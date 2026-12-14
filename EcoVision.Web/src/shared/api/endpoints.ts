export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    verifyEmail: '/auth/verify-email',
    passwordResetRequest: '/auth/password-reset/request',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
  },
  admin: {
    establishment: '/admin/establishment',
    analytics: '/admin/analytics',
    meterReadings: '/admin/meter-readings',
    utilityBills: '/admin/utility-bills',
    waterEntries: '/admin/water-entries',
    emissionFactors: '/admin/emission-factors',
  },
} as const;
