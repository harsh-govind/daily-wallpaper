"use client";

import { createContext } from "react";

import type { LandingEnvironment } from "@/types/landing/environment";
import type { LandingEnvironmentProviderProps } from "@/types/landing/page";

export const LandingEnvironmentContext = createContext<LandingEnvironment | null>(null);

export function LandingEnvironmentProvider({ initial, children }: LandingEnvironmentProviderProps) {
  return <LandingEnvironmentContext value={initial}>{children}</LandingEnvironmentContext>;
}
