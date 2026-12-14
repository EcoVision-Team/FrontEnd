export type ThemeMode = 'dark' | 'light';
export type Locale = 'en' | 'ar';
export type UserRole = 'Admin' | 'Viewer';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  emailVerified: boolean;
  hasEstablishment: boolean;
  establishmentName?: string;
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
}

export interface Establishment {
  id: string;
  name: string;
  type: string;
  city: string;
  areaM2: number;
  occupants: number;
  cameraModuleEnabled: boolean;
}

export interface DetectionRecord {
  id: string;
  time: string;
  detector: 'Food' | 'Smoke' | 'Electricity Consumption';
  kgCo2e: number;
}

export interface DashboardSummary {
  tip: string;
  totalCarbonKgCo2e: number;
  totalDeltaPercent: number;
  electricityKgCo2e: number;
  electricityDeltaPercent: number;
  waterKgCo2e: number;
  waterDeltaPercent: number;
  smokeKgCo2e: number;
  smokeDeltaPercent: number;
  foodKgCo2e: number;
  foodDeltaPercent: number;
  trend: {
    category: string;
    detail: string;
  };
  signals: Array<{
    id: string;
    label: string;
    status: 'active' | 'review' | 'error';
    category: 'food' | 'occupancy' | 'electricity' | 'smoke';
  }>;
  occupancy: {
    peopleInFloor: number;
    capacity: number;
    percentOccupied: number;
  };
  recentDetections: DetectionRecord[];
}

export interface MeterReading {
  id: string;
  date: string;
  meterKwh: number;
  deltaKwh: number;
  kgCo2e: number;
  zone: string;
  notes?: string;
  status?: 'on_track' | 'review_needed' | 'reading_error';
}

export interface UtilityBill {
  id: string;
  utility: 'electricity' | 'water';
  billingMonth: string;
  totalUsage: number;
  amountEgp: number;
  kgCo2e: number;
  receiptFileName?: string;
  createdAt: string;
}

export interface WaterEntry {
  id: string;
  date: string;
  cubicMeters: number;
  kgCo2e: number;
  zone?: string;
  notes?: string;
}

export interface EmissionFactor {
  id: string;
  utility: 'electricity' | 'water' | 'food' | 'smoke';
  name: string;
  value: number;
  unit: string;
  version: number;
  effectiveFrom: string;
  source: string;
  status: 'active' | 'archived';
}

export interface AnalyticsOverview {
  periodLabel: string;
  electricity: {
    totalKwh: number;
    totalKgCo2e: number;
    series: Array<{ date: string; value: number }>;
  };
  water: {
    totalM3: number;
    totalKgCo2e: number;
    series: Array<{ date: string; value: number }>;
  };
  food: {
    totalKgCo2e: number;
    series: Array<{ date: string; value: number }>;
  };
  smoke: {
    totalKgCo2e: number;
    series: Array<{ date: string; value: number }>;
  };
  totalFootprintTCo2e: number;
  deltaVsPreviousPercent: number;
  intensity: {
    euiKwhPerM2: number;
    kgCo2ePerOccupant: number;
    scope2Percent: number;
    scope3Percent: number;
  };
}
