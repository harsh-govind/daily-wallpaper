import { cookies } from "next/headers";

import { LANDING_FALLBACK_TIME_ZONE, LANDING_TIME_ZONE_COOKIE } from "@/constants/landing/today";
import { isValidTimeZone, todayInTimeZone } from "@/lib/utils/date";
import type { VisitorToday } from "@/types/landing/page";

export async function visitorToday(): Promise<VisitorToday> {
  const stored = (await cookies()).get(LANDING_TIME_ZONE_COOKIE)?.value;
  const timeZone = isValidTimeZone(stored) ? stored : LANDING_FALLBACK_TIME_ZONE;

  return { todayKey: todayInTimeZone(timeZone), timeZone };
}
