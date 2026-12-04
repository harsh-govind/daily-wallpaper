export const JULIAN_UNIX_EPOCH = 2440587.5;

export const J2000 = 2451545;

export const SYNODIC_MONTH = 29.530588853;

export const REFERENCE_NEW_MOON_JD = 2451550.1;

export const SUN_ALTITUDE = {
  sunrise: -0.833,
  civilTwilight: -6,
  goldenHour: 6,
} as const;

export const OBLIQUITY_DEGREES = 23.439;

export const MOON_PHASE_NAMES = [
  "New moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full moon",
  "Waning gibbous",
  "Last quarter",
  "Waning crescent",
] as const;
