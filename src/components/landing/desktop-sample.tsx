"use client";

import { DesktopPreview } from "@/components/templates/preview/desktop-preview";
import { useHydrated } from "@/hooks/landing/use-hydrated";
import type { DesktopSampleProps } from "@/types/landing/home";

export function DesktopSample({ device, imageUrl, label }: DesktopSampleProps) {
  const hydrated = useHydrated();

  return <DesktopPreview device={device} imageUrl={imageUrl} loading={false} showOverlay={hydrated} placeholder={label} />;
}
