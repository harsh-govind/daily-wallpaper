"use client";

import { createContext, useMemo, useState } from "react";

import type { LandingDeviceProviderProps, LandingDeviceValue } from "@/types/landing/home";
import type { DeviceKind } from "@/types/devices/device";

export const LandingDeviceContext = createContext<LandingDeviceValue | null>(null);

export function LandingDeviceProvider({ initial, children }: LandingDeviceProviderProps) {
  const [kind, setKind] = useState<DeviceKind>(initial);
  const value = useMemo(() => ({ kind, setKind, defaultKind: initial }), [kind, initial]);

  return <LandingDeviceContext.Provider value={value}>{children}</LandingDeviceContext.Provider>;
}
