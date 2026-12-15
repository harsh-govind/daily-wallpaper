"use client";

import { LockScreenOverlay } from "@/components/templates/preview/lock-screen-overlay";
import { useHydrated } from "@/hooks/landing/use-hydrated";
import type { LiveLockScreenProps } from "@/types/share/card";

export function LiveLockScreen({ device }: LiveLockScreenProps) {
  const hydrated = useHydrated();

  return hydrated ? <LockScreenOverlay device={device} widgets="none" /> : null;
}
