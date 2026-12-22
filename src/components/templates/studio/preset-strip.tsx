"use client";

import { PresetSwatchTile } from "@/components/templates/studio/preset-swatch";
import { STYLE_PRESETS } from "@/constants/templates/presets";
import { STUDIO_COPY } from "@/constants/templates/studio";
import { cn } from "@/lib/utils";
import type { PresetStripProps } from "@/types/components/templates";

export function PresetStrip({ activeId, onApply }: PresetStripProps) {
  return (
    <section aria-labelledby="studio-presets">
      <h2 id="studio-presets" className="text-base font-semibold">
        {STUDIO_COPY.presetsLabel}
      </h2>
      <p className="mt-0.5 text-sm text-muted-foreground">{STUDIO_COPY.presetsHint}</p>
      <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-3.5">
        {STYLE_PRESETS.map((preset) => {
          const active = preset.id === activeId;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApply(preset)}
              aria-pressed={active}
              className="flex min-w-0 flex-col gap-2 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <PresetSwatchTile preset={preset} active={active} />
              <span
                className={cn("truncate text-[13px] font-medium", active ? "text-foreground" : "text-muted-foreground")}
              >
                {preset.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
