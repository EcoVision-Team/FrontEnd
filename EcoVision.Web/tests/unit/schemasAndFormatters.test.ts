import { describe, expect, it } from 'vitest';
import { loginSchema, registerSchema } from '@/features/auth/schemas/authSchemas';
import { meterReadingSchema } from '@/features/electricity/schemas/electricitySchemas';
import { emissionFactorSchema } from '@/features/emission-factors/schemas/factorSchema';
import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import { formatDateLabel, formatNumber } from '@/shared/lib/utils';

describe('Formatters', () => {
  it('formats numbers according to active locale', () => {
    expect(formatNumber(1234, 'en')).toBe('1,234');
    expect(formatDateLabel('2026-11-22', 'en')).toContain('2026');
  });
});

describe('Zod Schemas', () => {
  it('validates login credentials', () => {
    expect(
      loginSchema.safeParse({ email: 'admin@greenfield.edu', password: 'Password1', rememberMe: true }).success,
    ).toBe(true);
    expect(
      loginSchema.safeParse({ email: 'not-an-email', password: '123' }).success,
    ).toBe(false);
  });

  it('rejects mismatched passwords in registration schema', () => {
    const res = registerSchema.safeParse({
      fullName: 'Alex Morgan',
      phone: '01000000000',
      email: 'alex@greenfield.edu',
      password: 'Password1',
      confirmPassword: 'Password2',
      agreeTerms: true,
    });
    expect(res.success).toBe(false);
  });

  it('validates meter readings and emission factors', () => {
    expect(
      meterReadingSchema.safeParse({
        date: '2026-11-23',
        meterKwh: 129000,
        zone: 'Main Campus',
      }).success,
    ).toBe(true);

    expect(
      emissionFactorSchema.safeParse({
        utility: 'electricity',
        name: 'Egypt Grid',
        value: 0.447,
        unit: 'kg CO2e / kWh',
        source: 'IEA',
        effectiveFrom: '2026-01-01',
      }).success,
    ).toBe(true);
  });
});

describe('API Mock Validations (422 negative delta & 409 duplicate)', () => {
  it('rejects negative delta meter readings with 422', async () => {
    await expect(
      httpClient.post(API_ENDPOINTS.admin.meterReadings, {
        date: '2026-11-25',
        meterKwh: 1000,
        zone: 'Main Campus',
      }),
    ).rejects.toMatchObject({ status: 422, code: 'NEGATIVE_DELTA' });
  });

  it('rejects duplicate date + zone meter readings with 409', async () => {
    await expect(
      httpClient.post(API_ENDPOINTS.admin.meterReadings, {
        date: '2026-11-22',
        meterKwh: 129500,
        zone: 'Main Campus',
      }),
    ).rejects.toMatchObject({ status: 409, code: 'DUPLICATE_READING' });
  });
});
