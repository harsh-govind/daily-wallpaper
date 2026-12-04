import { SOLAR_TERM_DEGREES, SOLAR_TERM_START_LONGITUDE } from "@/constants/templates/solar-terms/terms";
import { solarLongitude } from "@/lib/astronomy/sun";
import { addDays } from "@/lib/utils/date";

export function solarTermIndex(dateKey: string) {
  const offset = (solarLongitude(dateKey) - SOLAR_TERM_START_LONGITUDE + 360) % 360;
  return Math.floor(offset / SOLAR_TERM_DEGREES);
}

export function solarCycleStart(dateKey: string) {
  let date = dateKey;

  for (let step = 0; step < 400; step += 1) {
    if (solarTermIndex(date) === 0 && solarTermIndex(addDays(date, -1)) !== 0) {
      return date;
    }

    date = addDays(date, -1);
  }

  return dateKey;
}
