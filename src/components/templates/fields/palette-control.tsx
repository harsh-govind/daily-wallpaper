import { FormField } from "@/components/templates/fields/form-field";
import { buildPalette } from "@/lib/wallpaper/colors";
import { cn } from "@/lib/utils";
import type { SelectControlProps } from "@/types/components/templates";

export function PaletteControl({ field, value, onChange }: SelectControlProps) {
  return (
    <FormField label={field.label} hint={field.hint}>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {field.options.map((option) => {
          const palette = buildPalette(option.value);

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={option.value === value}
              className={cn(
                "flex flex-col gap-1.5 rounded-lg border p-1.5 text-left text-xs transition-colors",
                option.value === value ? "border-foreground" : "hover:bg-muted",
              )}
            >
              <span
                className="flex h-7 items-center justify-center gap-0.5 rounded-md"
                style={{ backgroundColor: palette.background }}
              >
                {palette.levels.slice(1).map((color, index) => (
                  <span key={index} className="size-2 rounded-full" style={{ backgroundColor: color }} />
                ))}
              </span>
              <span className="px-0.5">{option.label}</span>
            </button>
          );
        })}
      </div>
    </FormField>
  );
}
