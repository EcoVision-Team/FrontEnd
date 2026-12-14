import type {
  AnalyticsOverview,
  AuthUser,
  DashboardSummary,
  EmissionFactor,
  Establishment,
  MeterReading,
  UtilityBill,
  WaterEntry,
} from '@/shared/types';

export interface MockDbState {
  users: AuthUser[];
  establishment: Establishment;
  emissionFactors: EmissionFactor[];
  meterReadings: MeterReading[];
  utilityBills: UtilityBill[];
  waterEntries: WaterEntry[];
}

export const DEFAULT_USER: AuthUser = {
  id: 'usr-admin-1',
  fullName: 'Alex Morgan',
  email: 'admin@greenfield.edu',
  phone: '+20 100 555 0199',
  role: 'Admin',
  emailVerified: true,
  hasEstablishment: true,
  establishmentName: 'Greenfield University',
};

export const mockDb: MockDbState = {
  users: [DEFAULT_USER],
  establishment: {
    id: 'est-1',
    name: 'Greenfield University',
    type: 'University campus',
    city: 'Cairo',
    areaM2: 24000,
    occupants: 1200,
    cameraModuleEnabled: true,
  },
  emissionFactors: [
    {
      id: 'ef-elec-2',
      utility: 'electricity',
      name: 'Egypt Grid Electricity (SRS v2.2)',
      value: 0.447,
      unit: 'kg CO2e / kWh',
      version: 2,
      effectiveFrom: '2026-01-01',
      source: 'Egypt Ministry of Electricity & IEA 2025',
      status: 'active',
    },
    {
      id: 'ef-elec-1',
      utility: 'electricity',
      name: 'Egypt Grid Electricity (Legacy)',
      value: 0.512,
      unit: 'kg CO2e / kWh',
      version: 1,
      effectiveFrom: '2024-01-01',
      source: 'IEA 2023 Baseline',
      status: 'archived',
    },
    {
      id: 'ef-water-1',
      utility: 'water',
      name: 'Municipal Water Supply & Treatment',
      value: 0.345,
      unit: 'kg CO2e / m³',
      version: 1,
      effectiveFrom: '2026-01-01',
      source: 'DEFRA Water Conversion Factors',
      status: 'active',
    },
    {
      id: 'ef-food-1',
      utility: 'food',
      name: 'Campus Cafeteria Meal Waste & Prep',
      value: 1.8,
      unit: 'kg CO2e / event',
      version: 1,
      effectiveFrom: '2026-01-01',
      source: 'EcoVision AI Estimator v1',
      status: 'active',
    },
    {
      id: 'ef-smoke-1',
      utility: 'smoke',
      name: 'Tobacco / Smoke Event Factor',
      value: 0.2,
      unit: 'kg CO2e / event',
      version: 1,
      effectiveFrom: '2026-01-01',
      source: 'EcoVision AI Estimator v1',
      status: 'active',
    },
  ],
  meterReadings: [
    {
      id: 'mr-1',
      date: '2026-11-22',
      meterKwh: 128450,
      deltaKwh: 1020,
      kgCo2e: 455.94,
      zone: 'Main Campus',
      notes: 'Evening lab wing HVAC schedule checked',
      status: 'on_track',
    },
    {
      id: 'mr-2',
      date: '2026-11-21',
      meterKwh: 127430,
      deltaKwh: 830,
      kgCo2e: 371.01,
      zone: 'Main Campus',
      notes: 'Weekend reduced schedule',
      status: 'on_track',
    },
    {
      id: 'mr-3',
      date: '2026-11-20',
      meterKwh: 126600,
      deltaKwh: 1150,
      kgCo2e: 514.05,
      zone: 'Main Campus',
      notes: '',
      status: 'on_track',
    },
    {
      id: 'mr-4',
      date: '2026-11-19',
      meterKwh: 125450,
      deltaKwh: 1240,
      kgCo2e: 554.28,
      zone: 'Main Campus',
      notes: 'Auditorium event',
      status: 'review_needed',
    },
    {
      id: 'mr-5',
      date: '2026-11-18',
      meterKwh: 124210,
      deltaKwh: 1080,
      kgCo2e: 482.76,
      zone: 'Main Campus',
      status: 'on_track',
    },
    {
      id: 'mr-6',
      date: '2026-11-17',
      meterKwh: 123130,
      deltaKwh: 1120,
      kgCo2e: 500.64,
      zone: 'Main Campus',
      status: 'on_track',
    },
    {
      id: 'mr-7',
      date: '2026-11-16',
      meterKwh: 122010,
      deltaKwh: 980,
      kgCo2e: 438.06,
      zone: 'Main Campus',
      status: 'on_track',
    },
  ],
  utilityBills: [
    {
      id: 'bill-1',
      utility: 'electricity',
      billingMonth: '2026-10',
      totalUsage: 28400,
      amountEgp: 49700,
      kgCo2e: 12694.8,
      receiptFileName: 'oct-2026-electricity-bill.pdf',
      createdAt: '2026-11-02',
    },
  ],
  waterEntries: [
    { id: 'we-1', date: '2026-11-22', cubicMeters: 81, kgCo2e: 27.95, zone: 'Main Campus' },
    { id: 'we-2', date: '2026-11-21', cubicMeters: 72, kgCo2e: 24.84, zone: 'Main Campus' },
    { id: 'we-3', date: '2026-11-20', cubicMeters: 101, kgCo2e: 34.85, zone: 'Main Campus' },
    { id: 'we-4', date: '2026-11-19', cubicMeters: 94, kgCo2e: 32.43, zone: 'Main Campus' },
    { id: 'we-5', date: '2026-11-18', cubicMeters: 96, kgCo2e: 33.12, zone: 'Main Campus' },
    { id: 'we-6', date: '2026-11-17', cubicMeters: 88, kgCo2e: 30.36, zone: 'Main Campus' },
    { id: 'we-7', date: '2026-11-16', cubicMeters: 92, kgCo2e: 31.74, zone: 'Main Campus' },
  ],
};

export function getActiveFactor(utility: EmissionFactor['utility']): number {
  const active = mockDb.emissionFactors.find(
    (f) => f.utility === utility && f.status === 'active',
  );
  return active ? active.value : 0.447;
}

export function buildDashboardSummary(): DashboardSummary {
  const latestElec = mockDb.meterReadings[0];
  const latestWater = mockDb.waterEntries[0];
  const elecCo2 = latestElec ? latestElec.kgCo2e : 455.94;
  const waterCo2 = latestWater ? latestWater.kgCo2e : 27.95;
  const smokeCo2 = 1.6;
  const foodCo2 = 14.4;
  const total = Number((elecCo2 + waterCo2 + smokeCo2 + foodCo2).toFixed(2));

  return {
    tip: '"Always turn off lights, projectors, and lab computers before leaving an empty classroom."',
    totalCarbonKgCo2e: total,
    totalDeltaPercent: 8.4,
    electricityKgCo2e: elecCo2,
    electricityDeltaPercent: 8.4,
    waterKgCo2e: waterCo2,
    waterDeltaPercent: 6.2,
    smokeKgCo2e: smokeCo2,
    smokeDeltaPercent: 12.0,
    foodKgCo2e: foodCo2,
    foodDeltaPercent: 4.5,
    trend: {
      category: 'Electricity',
      detail: `${latestElec?.deltaKwh ?? 1020} kWh · 20h`,
    },
    signals: [
      { id: 'sig-1', label: 'FOOD DETECTION', status: 'active', category: 'food' },
      { id: 'sig-2', label: 'OCCUPANCY', status: 'active', category: 'occupancy' },
      { id: 'sig-3', label: 'ELECTRIC CONSUMPTION', status: 'active', category: 'electricity' },
      { id: 'sig-4', label: 'SMOKE DETECTION', status: 'active', category: 'smoke' },
    ],
    occupancy: {
      peopleInFloor: 312,
      capacity: mockDb.establishment.occupants,
      percentOccupied: Math.round((312 / Math.max(mockDb.establishment.occupants, 1)) * 100),
    },
    recentDetections: [
      { id: 'det-1', time: '10:41 AM', detector: 'Food', kgCo2e: 3.6 },
      { id: 'det-2', time: '08:52 AM', detector: 'Smoke', kgCo2e: 0.4 },
      { id: 'det-3', time: '08:30 AM', detector: 'Electricity Consumption', kgCo2e: 7.2 },
      { id: 'det-4', time: '08:15 AM', detector: 'Smoke', kgCo2e: 0.4 },
    ],
  };
}

export function buildAnalyticsOverview(period = 'month'): AnalyticsOverview {
  const elecFactor = getActiveFactor('electricity');
  const totalKwh = mockDb.meterReadings.reduce((acc, r) => acc + r.deltaKwh, 0) + 20980;
  const elecCo2 = Number((totalKwh * elecFactor).toFixed(2));
  const totalM3 = mockDb.waterEntries.reduce((acc, w) => acc + w.cubicMeters, 0) + 1856;
  const waterCo2 = Number((totalM3 * getActiveFactor('water')).toFixed(2));
  const foodCo2 = 960;
  const smokeCo2 = 8.4;
  const totalFootprintTCo2e = Number(((elecCo2 + waterCo2 + foodCo2 + smokeCo2) / 1000).toFixed(2));

  const dates = [
    '01 Nov', '03 Nov', '05 Nov', '07 Nov', '09 Nov', '11 Nov',
    '13 Nov', '15 Nov', '17 Nov', '19 Nov', '21 Nov', '22 Nov',
  ];

  const multiplier = period === 'week' ? 0.35 : period === 'year' ? 3.2 : 1;

  return {
    periodLabel: period === 'week' ? '16 – 22 Nov 2026' : '01 – 22 Nov 2026',
    electricity: {
      totalKwh: Math.round(totalKwh * multiplier),
      totalKgCo2e: Number((elecCo2 * multiplier).toFixed(2)),
      series: dates.map((d, i) => ({
        date: d,
        value: Math.round((880 + ((i * 137) % 390)) * multiplier),
      })),
    },
    water: {
      totalM3: Math.round(totalM3 * multiplier),
      totalKgCo2e: Number((waterCo2 * multiplier).toFixed(2)),
      series: dates.map((d, i) => ({
        date: d,
        value: Number(((32 + ((i * 11) % 18)) * multiplier).toFixed(1)),
      })),
    },
    food: {
      totalKgCo2e: Number((foodCo2 * multiplier).toFixed(2)),
      series: dates.map((d, i) => ({
        date: d,
        value: Math.round((32 + ((i * 19) % 34)) * multiplier),
      })),
    },
    smoke: {
      totalKgCo2e: Number((smokeCo2 * multiplier).toFixed(2)),
      series: dates.map((d, i) => ({
        date: d,
        value: Number(((0.2 + ((i * 0.31) % 0.9)) * multiplier).toFixed(2)),
      })),
    },
    totalFootprintTCo2e: Number((totalFootprintTCo2e * multiplier).toFixed(2)),
    deltaVsPreviousPercent: -12.4,
    intensity: {
      euiKwhPerM2: Number(
        ((totalKwh * multiplier) / Math.max(mockDb.establishment.areaM2, 1)).toFixed(2),
      ),
      kgCo2ePerOccupant: Number(
        (
          ((elecCo2 + waterCo2 + foodCo2 + smokeCo2) * multiplier) /
          Math.max(mockDb.establishment.occupants, 1)
        ).toFixed(2),
      ),
      scope2Percent: Number(
        ((elecCo2 / Math.max(elecCo2 + waterCo2 + foodCo2 + smokeCo2, 1)) * 100).toFixed(1),
      ),
      scope3Percent: Number(
        (
          ((waterCo2 + foodCo2 + smokeCo2) /
            Math.max(elecCo2 + waterCo2 + foodCo2 + smokeCo2, 1)) *
          100
        ).toFixed(1),
      ),
    },
  };
}
