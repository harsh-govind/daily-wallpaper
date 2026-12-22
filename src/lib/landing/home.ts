import { HERO_COPY, HOME_LOCALE } from "@/constants/landing/home";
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
