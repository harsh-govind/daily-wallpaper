export const LUNATIONS_PER_YEAR = 12.3685;

export const MEEUS_PHASE_EPOCH = 2451550.09766;

export const MEEUS_SYNODIC = 29.530588861;

export const NEW_MOON_TERMS = [
  -0.4072, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208, -0.00111, -0.00057, 0.00056, -0.00042, 0.00042,
  0.00038, -0.00024, -0.00017,
] as const;

export const FULL_MOON_TERMS = [
  -0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209, -0.00111, -0.00057, 0.00056, -0.00042, 0.00042,
  0.00038, -0.00024, -0.00017,
] as const;

export const SEASON_MARKERS = [
  { longitude: 0, month: 3, day: 20, name: "March equinox", north: "Spring begins", south: "Autumn begins" },
  { longitude: 90, month: 6, day: 21, name: "June solstice", north: "Longest day", south: "Shortest day" },
  { longitude: 180, month: 9, day: 22, name: "September equinox", north: "Autumn begins", south: "Spring begins" },
  { longitude: 270, month: 12, day: 21, name: "December solstice", north: "Shortest day", south: "Longest day" },
] as const;

export const FULL_MOON_NAMES = [
  "Wolf Moon",
  "Snow Moon",
  "Worm Moon",
  "Pink Moon",
  "Flower Moon",
  "Strawberry Moon",
  "Buck Moon",
  "Sturgeon Moon",
  "Corn Moon",
  "Hunter's Moon",
  "Beaver Moon",
  "Cold Moon",
] as const;

export const METEOR_SHOWERS = [
  { name: "Quadrantids", month: 1, day: 3 },
  { name: "Lyrids", month: 4, day: 22 },
  { name: "Eta Aquariids", month: 5, day: 5 },
  { name: "Southern Delta Aquariids", month: 7, day: 30 },
  { name: "Perseids", month: 8, day: 12 },
  { name: "Draconids", month: 10, day: 8 },
  { name: "Orionids", month: 10, day: 21 },
  { name: "Leonids", month: 11, day: 17 },
  { name: "Geminids", month: 12, day: 14 },
  { name: "Ursids", month: 12, day: 22 },
] as const;
