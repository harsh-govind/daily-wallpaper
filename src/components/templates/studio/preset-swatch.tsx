import { presetSwatch } from "@/lib/templates/presets";
import { cn } from "@/lib/utils";
import type { PresetSwatchTileProps } from "@/types/components/templates";

export function PresetSwatchTile({ preset, active = false }: PresetSwatchTileProps) {
  const swatch = presetSwatch(preset);

  return (
    <span
      className={cn(
        "relative flex h-12 w-full items-center justify-center gap-1 overflow-hidden rounded-lg ring-1 ring-black/10 ring-inset dark:ring-white/15",
        active && "outline-2 outline-offset-2 outline-primary",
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
  );
}
