import { HERO_COPY, HERO_COUNTDOWN_DAYS, HOME_LOCALE } from "@/constants/landing/home";
import { COUNTDOWN_FIELD_KEYS } from "@/constants/templates/countdown/definition";
import { addDays, parseDateKey } from "@/lib/utils/date";
import type { HeroDay } from "@/types/landing/home";

export function heroDays(todayKey: string): HeroDay[] {
  return HERO_COPY.days.map(({ id, label, offset }) => {
    const key = addDays(todayKey, offset);

    return {
      id,
      label,
      key,
      longDate: parseDateKey(key).toLocaleDateString(HOME_LOCALE, {
        weekday: "long",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }),
    };
  });
}

export function heroCountdown(todayKey: string): Record<string, string> {
  return {
    [COUNTDOWN_FIELD_KEYS.start]: addDays(todayKey, -HERO_COUNTDOWN_DAYS.before),
    [COUNTDOWN_FIELD_KEYS.target]: addDays(todayKey, HERO_COUNTDOWN_DAYS.after),
  };
}
