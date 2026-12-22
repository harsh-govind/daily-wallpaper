"use client";

import { useState } from "react";

import { DeviceToggle } from "@/components/templates/preview/device-toggle";
import { ScreenPreview } from "@/components/templates/preview/screen-preview";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { STUDIO_COPY } from "@/constants/templates/studio";
import { DESKTOP_LAYOUT } from "@/constants/wallpaper/desktop";
import type { StudioStageProps } from "@/types/components/templates";

export function StudioStage({
  device,
  kind,
  onKindChange,
  desktopSize,
  onDesktopSizeChange,
  widgets,
  imageUrl,
  loading,
  placeholder,
  error,
}: StudioStageProps) {
  const [showOverlay, setShowOverlay] = useState(true);

  return (
    <section
      aria-label={STUDIO_COPY.previewLabel}
      className="sticky top-14 z-20 flex h-(--stage-height) flex-col items-center gap-3 border-b border-border bg-muted p-3 lg:static lg:h-auto lg:min-h-0 lg:gap-5 lg:border-b-0 lg:p-6"
    >
      <div className="order-2 flex w-full items-center justify-center gap-x-6 lg:order-none">
        <DeviceToggle value={kind} onValueChange={onKindChange} className="bg-border/70 dark:bg-secondary" />
      </div>
      <div className="flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center">
        <ScreenPreview
          device={device}
          widgets={widgets}
          imageUrl={imageUrl}
          loading={loading}
          showOverlay={showOverlay}
          placeholder={placeholder}
        />
      </div>
      {error ? (
        <p role="alert" className="order-first text-center text-sm font-medium text-destructive lg:order-none">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 max-lg:hidden">
        {kind === "desktop" ? (
          <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
            <span aria-hidden="true">{STUDIO_COPY.contentSize}</span>
            <Slider
              aria-label={STUDIO_COPY.contentSize}
              className="w-44"
              min={DESKTOP_LAYOUT.minSize}
              max={DESKTOP_LAYOUT.maxSize}
              step={1}
              value={[desktopSize]}
              onValueChange={([next]) => onDesktopSizeChange(next)}
            />
            <span className="w-10 text-right tabular-nums">{desktopSize}%</span>
          </div>
        ) : null}
        <div className="flex items-center gap-3">
          <Switch id="show-overlay" checked={showOverlay} onCheckedChange={setShowOverlay} />
          <Label htmlFor="show-overlay" className="text-muted-foreground">
            {kind === "desktop" ? STUDIO_COPY.showDesktopOverlay : STUDIO_COPY.showOverlay}
          </Label>
        </div>
      </div>
    </section>
  );
}
