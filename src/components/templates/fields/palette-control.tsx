import { FormField } from "@/components/templates/fields/form-field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { buildPalette } from "@/lib/wallpaper/colors";
import type { SelectControlProps } from "@/types/components/templates";

export function PaletteControl({ field, value, onChange }: SelectControlProps) {
  return (
    <FormField label={field.label} hint={field.hint}>
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(next) => next && onChange(next)}
        aria-label={field.label}
        className="grid w-full grid-cols-3 sm:grid-cols-4"
      >
        {field.options.map((option) => {
          const palette = buildPalette(option.value);

          return (
            <ToggleGroupItem
              key={option.value}
              value={option.value}
              aria-label={option.label}
              className="h-auto flex-col items-stretch gap-1.5 border border-border p-1.5 text-left text-xs font-medium hover:border-foreground hover:bg-transparent data-[state=on]:border-foreground data-[state=on]:bg-transparent data-[state=on]:shadow-[inset_0_-2px_0_var(--signal)]"
            >
              <span
                className="flex h-7 items-center justify-center gap-0.5"
                style={{ backgroundColor: palette.background }}
              >
                {palette.levels.slice(1).map((color, index) => (
                  <span key={index} className="size-2 rounded-full" style={{ backgroundColor: color }} />
                ))}
              </span>
              <span className="px-0.5">{option.label}</span>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </FormField>
  );
}
