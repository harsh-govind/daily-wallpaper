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
        className="grid w-full grid-cols-4 gap-2"
      >
        {field.options.map((option) => {
          const palette = buildPalette(option.value);

          return (
            <ToggleGroupItem
              key={option.value}
              value={option.value}
              aria-label={option.label}
              className="h-auto min-w-0 flex-col items-stretch gap-1.5 rounded-xl border border-border p-1.5 text-left text-[13px] font-medium text-muted-foreground hover:border-input hover:bg-transparent data-[state=on]:border-primary data-[state=on]:bg-transparent data-[state=on]:text-foreground data-[state=on]:ring-1 data-[state=on]:ring-primary"
            >
              <span
                className="flex h-8 items-center rounded-lg justify-center gap-0.5"
                style={{ backgroundColor: palette.background }}
              >
                {palette.levels.slice(1).map((color, index) => (
                  <span key={index} className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
                ))}
              </span>
              <span className="truncate px-0.5">{option.label}</span>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </FormField>
  );
}
