import { TEMPERATURE_SAMPLE } from "@/constants/templates/temperature/sample";
import { TEMPERATURE_STRIPES } from "@/constants/templates/temperature/scale";
import { seededRandom } from "@/lib/templates/sample";
import { dayOfYear } from "@/lib/utils/date";
import type { DailyTemperature } from "@/types/templates/sources";

export function sampleTemperatures(dates: string[], fahrenheit: boolean): DailyTemperature {
  const random = seededRandom("temperature");

  return new Map(
    dates.map((date) => {
      const angle = ((dayOfYear(date) - TEMPERATURE_SAMPLE.warmestDayOfYear) / 365) * 2 * Math.PI;
      const celsius =
        TEMPERATURE_SAMPLE.meanCelsius +
        TEMPERATURE_SAMPLE.amplitudeCelsius * Math.cos(angle) +
        (random() - 0.5) * 2 * TEMPERATURE_SAMPLE.noiseCelsius;

      return [date, fahrenheit ? celsius * 1.8 + 32 : celsius];
    }),
  );
}

export function temperatureBucket(value: number, min: number, max: number, buckets: number) {
  const ratio = max > min ? (value - min) / (max - min) : 0.5;
  return Math.min(buckets - 1, Math.max(0, Math.floor(ratio * buckets)));
}

export function stripeColor(value: number, min: number, max: number) {
  return TEMPERATURE_STRIPES[temperatureBucket(value, min, max, TEMPERATURE_STRIPES.length)];
}
