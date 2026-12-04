import {
  MOON_PHASE_NAMES,
  REFERENCE_NEW_MOON_JD,
  SYNODIC_MONTH,
} from "@/constants/astronomy/constants";
import { julianDayAtNoon } from "@/lib/astronomy/julian";
import { addDays } from "@/lib/utils/date";
import type { MoonState } from "@/types/astronomy/sun";

export function moonPhase(dateKey: string) {
  const age = (((julianDayAtNoon(dateKey) - REFERENCE_NEW_MOON_JD) % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  return age / SYNODIC_MONTH;
}

export function moonState(dateKey: string): MoonState {
  const phase = moonPhase(dateKey);

  return {
    phase,
    illumination: (1 - Math.cos(2 * Math.PI * phase)) / 2,
    name: MOON_PHASE_NAMES[Math.floor(phase * 8 + 0.5) % 8],
  };
}

export function daysUntilPhase(dateKey: string, target: number) {
  for (let offset = 1; offset <= 31; offset += 1) {
    const previous = moonPhase(addDays(dateKey, offset - 1));
    const current = moonPhase(addDays(dateKey, offset));
    const crossed =
      target === 0 ? current < previous : previous < target && current >= target;

    if (crossed) {
      return offset;
    }
  }

  return null;
}
