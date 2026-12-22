"use client";

import { DesktopPreview } from "@/components/templates/preview/desktop-preview";
import { useHydrated } from "@/hooks/landing/use-hydrated";
import type { DesktopSampleProps } from "@/types/landing/home";

export function DesktopSample({ device, imageUrl, label }: DesktopSampleProps) {
  // The overlay shows the visitor's own clock, which the server can't know.
  const hydrated = useHydrated();

  return <DesktopPreview device={device} imageUrl={imageUrl} loading={false} showOverlay={hydrated} placeholder={label} />;
}
