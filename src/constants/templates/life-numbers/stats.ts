export const LIFE_NUMBER_RATES = {
  synodicMonthDays: 29.530588853,
  tropicalYearDays: 365.2422,
  earthOrbitKm: 940_000_000,
  heartbeatsPerMinute: 70,
  breathsPerMinute: 15,
  sleepShare: 1 / 3,
  blinksPerWakingMinute: 15,
} as const;

export const LIFE_NUMBER_MILESTONE_STEP = 1000;

export const LIFE_NUMBERS_PT = {
  valueSize: 44,
  landscapeValueSize: 76,
  labelSize: 13,
  rowGap: 26,
  labelGap: 6,
} as const;

export const LIFE_NUMBER_SETS = ["time", "cosmic", "body"] as const;
