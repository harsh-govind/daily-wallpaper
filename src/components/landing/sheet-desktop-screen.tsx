"use client";

import { DesktopPreview } from "@/components/templates/preview/desktop-preview";
import type { SheetDesktopScreenProps } from "@/types/landing/sheet";

export function SheetDesktopScreen({ device, imageUrl, label }: SheetDesktopScreenProps) {
  return <DesktopPreview device={device} imageUrl={imageUrl} loading={false} showOverlay placeholder={label} />;
}
