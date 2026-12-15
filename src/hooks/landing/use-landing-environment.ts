"use client";

import { useCallback, useContext, useSyncExternalStore } from "react";

import { LandingEnvironmentContext } from "@/contexts/landing/landing-environment-context";
import { detectEnvironment } from "@/lib/landing/environment";
import type { LandingEnvironment } from "@/types/landing/environment";

function subscribe() {
  return () => {};
}

function readEnvironment(): LandingEnvironment | null {
  return detectEnvironment(navigator.userAgent, navigator.maxTouchPoints);
}

export function useLandingEnvironment() {
  const initial = useContext(LandingEnvironmentContext);
  const readServerEnvironment = useCallback(() => initial, [initial]);

  return useSyncExternalStore(subscribe, readEnvironment, readServerEnvironment);
}
