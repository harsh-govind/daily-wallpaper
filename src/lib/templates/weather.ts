import { SAMPLE_WEATHER_CODES, WEATHER_CODE_LABELS } from "@/constants/templates/week-ahead/weather";
import { seededRandom } from "@/lib/templates/sample";
import { addDays } from "@/lib/utils/date";
import type { DailyForecast, HourlyValue, KpReading } from "@/types/templates/sources";

export function weatherLabel(code: number) {
  return WEATHER_CODE_LABELS.find((entry) => entry.codes.some((candidate) => candidate === code))?.label ?? "Mixed";
}

export function sampleForecast(todayKey: string, days: number, fahrenheit: boolean): DailyForecast[] {
  const random = seededRandom(`forecast:${todayKey}`);
  const convert = (celsius: number) => (fahrenheit ? celsius * 1.8 + 32 : celsius);

  return Array.from({ length: days }, (_, index) => {
    const low = -3 + random() * 5;
    const code = SAMPLE_WEATHER_CODES[index % SAMPLE_WEATHER_CODES.length];
    return {
      date: addDays(todayKey, index),
      low: convert(low),
      high: convert(low + 2 + random() * 6),
      precipitation: code >= 51 ? 55 + Math.round(random() * 40) : Math.round(random() * 20),
      code,
    };
  });
}

export function sampleAirQuality(todayKey: string, scaleMax: number): HourlyValue[] {
  const random = seededRandom(`air:${todayKey}`);

  return Array.from({ length: 48 }, (_, index) => {
    const hour = index % 24;
    const rush = Math.exp(-((hour - 8) ** 2) / 6) + 0.8 * Math.exp(-((hour - 18) ** 2) / 8);
    const value = scaleMax * (0.12 + 0.32 * rush + random() * 0.08);
    return { time: `${addDays(todayKey, Math.floor(index / 24))}T${String(hour).padStart(2, "0")}:00`, value: Math.round(value) };
  });
}

export function sampleKp(now: Date): KpReading[] {
  const random = seededRandom("kp");
  const start = Math.floor(now.getTime() / 10_800_000) * 10_800_000 - 8 * 10_800_000;

  return Array.from({ length: 32 }, (_, index) => {
    const time = new Date(start + index * 10_800_000);
    const storm = Math.exp(-((index - 18) ** 2) / 8) * 4;
    return {
      time: time.toISOString(),
      kp: Math.round((1.3 + random() * 1.4 + storm) * 3) / 3,
      kind: index < 8 ? "observed" : "predicted",
    };
  });
}
