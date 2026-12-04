import { FormField } from "@/components/home/wallpaper-form/form-field";
import { WIDGET_PLACEMENTS } from "@/constants/wallpaper/widgets";
import { cn } from "@/lib/utils";
import type { WidgetPlacementPickerProps } from "@/types/components/home";

export function WidgetPlacementPicker({ value, onChange }: WidgetPlacementPickerProps) {
  return (
    <FormField label="Lock screen widgets" hint="The grid moves to stay clear of your widget row.">
      <div className="grid grid-cols-3 gap-1 rounded-lg border p-1">
        {WIDGET_PLACEMENTS.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={option.id === value}
            className={cn(
              "rounded-md px-2 py-1.5 text-xs transition-colors",
              option.id === value ? "bg-foreground text-background" : "hover:bg-muted",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </FormField>
  );
}
