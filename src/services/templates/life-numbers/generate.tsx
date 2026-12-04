import { LIFE_NUMBERS_FIELD_KEYS } from "@/constants/templates/life-numbers/definition";
import {
  LIFE_NUMBER_MILESTONE_STEP,
  LIFE_NUMBER_RATES,
  LIFE_NUMBER_SETS,
} from "@/constants/templates/life-numbers/stats";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { addDays, daysBetween, formatHumanDate, pluralDays } from "@/lib/utils/date";
import { formatLargeNumber } from "@/lib/utils/numbers";
import { renderStatList } from "@/services/templates/shared/views/stat-list";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { StatRow } from "@/types/templates/stats";

function statRows(set: (typeof LIFE_NUMBER_SETS)[number], days: number): StatRow[] {
  const minutes = days * 1440;
  const years = days / LIFE_NUMBER_RATES.tropicalYearDays;

  switch (set) {
    case "cosmic":
      return [
        { value: formatLargeNumber(days / LIFE_NUMBER_RATES.synodicMonthDays), label: "Full moons seen" },
        { value: years.toFixed(2), label: "Laps around the sun" },
        { value: `${formatLargeNumber(years * LIFE_NUMBER_RATES.earthOrbitKm)} km`, label: "Travelled with Earth" },
        { value: formatLargeNumber(days), label: "Turns of the planet" },
      ];
    case "body":
      return [
        { value: formatLargeNumber(minutes * LIFE_NUMBER_RATES.heartbeatsPerMinute), label: "Heartbeats" },
        { value: formatLargeNumber(minutes * LIFE_NUMBER_RATES.breathsPerMinute), label: "Breaths" },
        { value: formatLargeNumber(days * 24 * LIFE_NUMBER_RATES.sleepShare), label: "Hours asleep" },
        {
          value: formatLargeNumber(minutes * (1 - LIFE_NUMBER_RATES.sleepShare) * LIFE_NUMBER_RATES.blinksPerWakingMinute),
          label: "Blinks",
        },
      ];
    case "time":
      return [
        { value: formatLargeNumber(days), label: "Days lived" },
        { value: formatLargeNumber(days / 7), label: "Weeks" },
        { value: formatLargeNumber(days * 24), label: "Hours" },
        { value: formatLargeNumber(days / (LIFE_NUMBER_RATES.tropicalYearDays / 4)), label: "Seasons" },
      ];
  }
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const birthDate = options.string(LIFE_NUMBERS_FIELD_KEYS.birthDate);
  const days = daysBetween(birthDate, context.todayKey);

  if (days < 0) {
    return { ok: false, status: 400, error: "That birthday is in the future." };
  }

  const set = oneOf(options.string(LIFE_NUMBERS_FIELD_KEYS.set), LIFE_NUMBER_SETS, "time");
  const nextMilestone = (Math.floor(days / LIFE_NUMBER_MILESTONE_STEP) + 1) * LIFE_NUMBER_MILESTONE_STEP;
  const milestoneToday = days > 0 && days % LIFE_NUMBER_MILESTONE_STEP === 0;
  const footer: FooterLine[] = milestoneToday
    ? [{ text: `Today is day ${days.toLocaleString("en-US")}`, tone: "accent" }]
    : [
        {
          text: `Day ${nextMilestone.toLocaleString("en-US")} is ${formatHumanDate(addDays(birthDate, nextMilestone))}`,
          tone: "primary",
        },
        { text: `in ${pluralDays(nextMilestone - days)}`, tone: "muted" },
      ];

  return {
    ok: true,
    fileLabel: `life-numbers-${set}`,
    render: (renderContext) => renderStatList(statRows(set, days), footer, renderContext),
  };
}

export const LIFE_NUMBERS_SERVER_MODULE: TemplateServerModule = { generate };
