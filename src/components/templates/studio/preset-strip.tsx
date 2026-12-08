"use client";

import { Check } from "lucide-react";

import { STYLE_PRESETS } from "@/constants/templates/presets";
import { presetSwatch } from "@/lib/templates/presets";
import { cn } from "@/lib/utils";
import type { PresetStripProps } from "@/types/components/templates";

export function PresetStrip({ activeId, onApply }: PresetStripProps) {
  return (
    <section aria-label="Style presets" className="flex flex-col gap-2">
      <h2 className="text-xs font-medium text-muted-foreground">Presets</h2>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {STYLE_PRESETS.map((preset) => {
          const swatch = presetSwatch(preset);
          const active = preset.id === activeId;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApply(preset)}
              aria-pressed={active}
              className={cn(
                "group flex w-28 shrink-0 flex-col gap-1.5 rounded-xl border bg-card p-1.5 text-left text-xs transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                active && "border-foreground",
              )}
            >
              <span
                className="relative flex h-12 items-center justify-center gap-1 overflow-hidden rounded-lg"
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
                {active ? (
                  <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-foreground text-background">
                    <Check className="size-3" />
                  </span>
                ) : null}
              </span>
              <span className="truncate px-0.5">{preset.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
