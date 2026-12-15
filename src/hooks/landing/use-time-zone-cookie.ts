"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { TIME_ZONE_COOKIE_MAX_AGE_SECONDS } from "@/constants/landing/hero";
import { LANDING_TIME_ZONE_COOKIE } from "@/constants/landing/today";
import { currentTimeZone, isValidTimeZone, todayInTimeZone } from "@/lib/utils/date";

function readCookie(name: string) {
  return document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export function useTimeZoneCookie(serverTodayKey: string) {
  const router = useRouter();

  useEffect(() => {
    const timeZone = currentTimeZone();

    if (!isValidTimeZone(timeZone) || readCookie(LANDING_TIME_ZONE_COOKIE) === timeZone) {
      return;
    }

    document.cookie = `${LANDING_TIME_ZONE_COOKIE}=${timeZone}; path=/; max-age=${TIME_ZONE_COOKIE_MAX_AGE_SECONDS}; samesite=lax`;

    if (todayInTimeZone(timeZone) !== serverTodayKey) {
      router.refresh();
    }
  }, [router, serverTodayKey]);
}
