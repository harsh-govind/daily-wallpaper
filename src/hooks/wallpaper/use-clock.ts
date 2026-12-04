"use client";

import { useEffect, useState } from "react";

import { formatLockScreenClock } from "@/lib/utils/date";
import type { LockScreenClock } from "@/types/wallpaper/clock";

const CLOCK_REFRESH_MS = 30_000;

export function useClock() {
  const [clock, setClock] = useState<LockScreenClock>(() => formatLockScreenClock(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setClock(formatLockScreenClock(new Date())), CLOCK_REFRESH_MS);
    return () => clearInterval(timer);
  }, []);

  return clock;
}
