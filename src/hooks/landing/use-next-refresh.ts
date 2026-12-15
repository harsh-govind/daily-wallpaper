"use client";

import { useSyncExternalStore } from "react";

import { MS_PER_MINUTE } from "@/constants/landing/sections";
import { currentMinute } from "@/lib/landing/sections";
import { nextLocalSix } from "@/lib/landing/today";
import { currentTimeZone } from "@/lib/utils/date";

function subscribeToMinutes(onChange: () => void) {
  let interval: ReturnType<typeof setInterval> | undefined;
  const timeout = setTimeout(() => {
    onChange();
    interval = setInterval(onChange, MS_PER_MINUTE);
  }, MS_PER_MINUTE - (Date.now() % MS_PER_MINUTE));

  document.addEventListener("visibilitychange", onChange);

  return () => {
    clearTimeout(timeout);
    clearInterval(interval);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function subscribeToNothing() {
  return () => {};
}

function readMinute() {
  return currentMinute();
}

export function useNextRefresh(serverMinute: number, serverTimeZone: string) {
  const minute = useSyncExternalStore(subscribeToMinutes, readMinute, () => serverMinute);
  const timeZone = useSyncExternalStore(subscribeToNothing, currentTimeZone, () => serverTimeZone);

  return { ms: nextLocalSix(new Date(minute * MS_PER_MINUTE), timeZone), timeZone };
}
