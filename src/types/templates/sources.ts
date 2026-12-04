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
