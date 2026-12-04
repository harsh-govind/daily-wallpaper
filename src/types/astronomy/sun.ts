export type SunTimes =
  | { kind: "normal"; sunriseMinutes: number; sunsetMinutes: number; daylightMinutes: number }
  | { kind: "polar-day"; daylightMinutes: number }
  | { kind: "polar-night"; daylightMinutes: number };

export type MoonState = {
  phase: number;
  illumination: number;
  name: string;
};
