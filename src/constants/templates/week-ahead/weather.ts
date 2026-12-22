export const WEATHER_CODE_LABELS = [
  { codes: [0], label: "Clear" },
  { codes: [1], label: "Mostly clear" },
  { codes: [2], label: "Partly cloudy" },
  { codes: [3], label: "Overcast" },
  { codes: [45, 48], label: "Fog" },
  { codes: [51, 53, 55, 56, 57], label: "Drizzle" },
  { codes: [61, 63, 65, 66, 67], label: "Rain" },
  { codes: [71, 73, 75, 77], label: "Snow" },
  { codes: [80, 81, 82], label: "Showers" },
  { codes: [85, 86], label: "Snow showers" },
  { codes: [95, 96, 99], label: "Thunderstorms" },
] as const;

export const RAIN_LIKELY_PERCENT = 50;

export const WEEK_AHEAD_PT = {
  rowHeight: 34,
  dayWidth: 44,
  tempWidth: 38,
  rainWidth: 40,
  barHeight: 8,
  textSize: 14,
  smallSize: 11,
  columnGap: 10,
} as const;

export const WEEK_COLUMNS_PT = {
  height: 360,
  daySize: 20,
  tempSize: 20,
  smallSize: 13,
  barWidth: 12,
  gap: 8,
} as const;

export const STRIPE_SCALE_CELSIUS = { min: -15, max: 35 } as const;

export const SAMPLE_WEATHER_CODES = [0, 2, 3, 61, 3, 71, 1, 45, 80, 2] as const;
