export type GeoLocation = {
  name: string;
  latitude: number;
  longitude: number;
  timeZone: string;
};

export type Holiday = {
  date: string;
  name: string;
};

export type DailyTemperature = Map<string, number>;

export type OnThisDayEntry = {
  year: number;
  text: string;
};

export type DailyForecast = {
  date: string;
  high: number;
  low: number;
  precipitation: number;
  code: number;
};

export type HourlyValue = {
  time: string;
  value: number;
};

export type KpReading = {
  time: string;
  kp: number;
  kind: "observed" | "estimated" | "predicted";
};
