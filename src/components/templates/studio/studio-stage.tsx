"use client";

import { Monitor, Smartphone } from "lucide-react";
import { useState } from "react";

import { ScreenPreview } from "@/components/templates/preview/screen-preview";
import { Label } from "@/components/ui/label";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { DEVICE_KIND_OPTIONS } from "@/constants/templates/shared/common-fields";
import { STUDIO_COPY } from "@/constants/templates/studio";
import type { StudioStageProps } from "@/types/components/templates";

const KIND_ICONS = { iphone: <Smartphone />, desktop: <Monitor /> } as const;

const KIND_OPTIONS = DEVICE_KIND_OPTIONS.map((option) => ({ ...option, icon: KIND_ICONS[option.value] }));

export function StudioStage({ device, kind, onKindChange, widgets, imageUrl, loading, placeholder, error }: StudioStageProps) {
  const [showOverlay, setShowOverlay] = useState(true);

  return (
    <section
      aria-label={STUDIO_COPY.previewLabel}
      className="sticky top-14 z-20 flex h-(--stage-height) flex-col items-center gap-3 border-b border-border bg-muted p-3 lg:static lg:h-auto lg:min-h-0 lg:gap-5 lg:border-b-0 lg:p-6"
    >
      <div className="order-2 flex w-full items-center justify-center gap-x-6 lg:order-none">
        <Segmented
          value={kind}
          onValueChange={onKindChange}
          options={KIND_OPTIONS}
          label={STUDIO_COPY.screenLabel}
          className="max-w-64 bg-border/70 dark:bg-secondary"
        />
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
      <div className="flex items-center gap-3 max-lg:hidden">
        <Switch id="show-overlay" checked={showOverlay} onCheckedChange={setShowOverlay} />
        <Label htmlFor="show-overlay" className="text-muted-foreground">
          {kind === "desktop" ? STUDIO_COPY.showDesktopOverlay : STUDIO_COPY.showOverlay}
        </Label>
      </div>
    </section>
  );
}
