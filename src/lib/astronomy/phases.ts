import {
  FULL_MOON_TERMS,
  LUNATIONS_PER_YEAR,
  MEEUS_PHASE_EPOCH,
  MEEUS_SYNODIC,
  NEW_MOON_TERMS,
} from "@/constants/astronomy/phases";
import { DEG, dateFromJulian, julianDay, normalizeDegrees } from "@/lib/astronomy/julian";
import { solarLongitudeAt } from "@/lib/astronomy/sun";

function phaseJulian(k: number, terms: readonly number[]) {
  const t = k / 1236.85;
  const e = 1 - 0.002516 * t - 0.0000074 * t * t;
  const m = normalizeDegrees(2.5534 + 29.1053567 * k - 0.0000014 * t * t) * DEG;
  const mp = normalizeDegrees(201.5643 + 385.81693528 * k + 0.0107582 * t * t) * DEG;
  const f = normalizeDegrees(160.7108 + 390.67050284 * k - 0.0016118 * t * t) * DEG;
  const omega = normalizeDegrees(124.7746 - 1.56375588 * k + 0.0020672 * t * t) * DEG;
  const arguments_ = [
    Math.sin(mp),
    e * Math.sin(m),
    Math.sin(2 * mp),
    Math.sin(2 * f),
    e * Math.sin(mp - m),
    e * Math.sin(mp + m),
    e * e * Math.sin(2 * m),
    Math.sin(mp - 2 * f),
    Math.sin(mp + 2 * f),
    e * Math.sin(2 * mp + m),
    Math.sin(3 * mp),
    e * Math.sin(m + 2 * f),
    e * Math.sin(m - 2 * f),
    e * Math.sin(2 * mp - m),
    Math.sin(omega),
  ];
  const mean = MEEUS_PHASE_EPOCH + MEEUS_SYNODIC * k + 0.00015437 * t * t;

  return mean + terms.reduce((sum, coefficient, index) => sum + coefficient * arguments_[index], 0);
}

export function moonPhaseInstants(from: Date, count: number) {
  const year = from.getUTCFullYear() + from.getUTCMonth() / 12;
  const start = Math.floor((year - 2000) * LUNATIONS_PER_YEAR) - 1;
  const instants: { kind: "new" | "full"; date: Date }[] = [];

  for (let k = start; instants.length < count; k += 1) {
    for (const [kind, offset, terms] of [
      ["new", 0, NEW_MOON_TERMS],
      ["full", 0.5, FULL_MOON_TERMS],
    ] as const) {
      const date = dateFromJulian(phaseJulian(k + offset, terms));
      if (date >= from && instants.length < count) {
        instants.push({ kind, date });
      }
    }
  }

  return instants;
}

export function solarLongitudeInstant(approximate: Date, targetLongitude: number) {
  const julian = julianDay(approximate);
  const offset = (value: number) => ((solarLongitudeAt(value) - targetLongitude + 540) % 360) - 180;
  let low = julian - 4;
  let high = julian + 4;

  for (let step = 0; step < 40; step += 1) {
    const middle = (low + high) / 2;
    if (offset(middle) < 0) low = middle;
    else high = middle;
  }

  return dateFromJulian((low + high) / 2);
}
