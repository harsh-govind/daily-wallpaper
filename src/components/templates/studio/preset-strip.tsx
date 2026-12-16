"use client";

import { STYLE_PRESETS } from "@/constants/templates/presets";
import { STUDIO_COPY } from "@/constants/templates/studio";
import { presetSwatch } from "@/lib/templates/presets";
import { cn } from "@/lib/utils";
import type { PresetStripProps } from "@/types/components/templates";

export function PresetStrip({ activeId, onApply }: PresetStripProps) {
  return (
    <section aria-label={STUDIO_COPY.presetsAria} className="flex flex-col gap-3 border-t border-foreground pt-3">
      <h2 className="text-xs font-semibold tracking-[0.12em] uppercase">{STUDIO_COPY.presetsLabel}</h2>
      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
        {STYLE_PRESETS.map((preset) => {
          const swatch = presetSwatch(preset);
          const active = preset.id === activeId;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApply(preset)}
              aria-pressed={active}
              className="group flex w-28 shrink-0 flex-col gap-2 text-left text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span
                className={cn(
                  "relative flex h-12 items-center justify-center gap-1 overflow-hidden border border-border transition-colors group-hover:border-foreground",
                  active && "border-foreground",
                )}
                style={{ background: swatch.background }}
              >
                {swatch.dots.map((color, index) => (
                  <span
                    key={index}
                    className={cn("size-2", swatch.diamond && "rotate-45")}
                    style={
                      swatch.ring
                        ? { borderRadius: swatch.radius, boxShadow: `inset 0 0 0 1.5px ${color}` }
                        : { borderRadius: swatch.radius, backgroundColor: color }
                    }
                  />
                ))}
              </span>
              <span
                className={cn(
                  "truncate border-t-2 border-transparent pt-1 font-semibold text-muted-foreground group-hover:text-foreground",
                  active && "border-signal text-foreground",
                )}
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
