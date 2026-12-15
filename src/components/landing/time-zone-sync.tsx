"use client";

import { useTimeZoneCookie } from "@/hooks/landing/use-time-zone-cookie";
import type { TimeZoneSyncProps } from "@/types/landing/page";

export function TimeZoneSync({ todayKey }: TimeZoneSyncProps) {
  useTimeZoneCookie(todayKey);
  return null;
}
