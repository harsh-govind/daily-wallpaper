"use client";

import { useSyncExternalStore } from "react";

import { currentTimeZone, todayInTimeZone } from "@/lib/utils/date";
import type { ClientToday } from "@/types/landing/hero";

function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function readTimeZone() {
  return currentTimeZone();
}

function readTodayKey() {
  return todayInTimeZone(currentTimeZone());
}

function readLocale() {
  return navigator.language;
}

function readServerLocale() {
  return undefined;
}

export function useClientToday(serverTodayKey: string, serverTimeZone: string): ClientToday {
  const timeZone = useSyncExternalStore(subscribe, readTimeZone, () => serverTimeZone);
  const todayKey = useSyncExternalStore(subscribe, readTodayKey, () => serverTodayKey);
  const locale = useSyncExternalStore(subscribe, readLocale, readServerLocale);

  return { todayKey, timeZone, locale };
}
