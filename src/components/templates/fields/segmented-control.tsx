import { FormField } from "@/components/templates/fields/form-field";
import { SEGMENT_CLASS } from "@/constants/templates/fields";
import { cn } from "@/lib/utils";
import type { SelectControlProps } from "@/types/components/templates";

export function SegmentedControl({ field, value, onChange }: SelectControlProps) {
  return (
    <FormField label={field.label} hint={field.hint}>
      <div
        className="grid gap-1 rounded-lg border p-1"
        style={{ gridTemplateColumns: `repeat(${field.options.length}, minmax(0, 1fr))` }}
      >
        {field.options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={option.value === value}
            className={cn(
              SEGMENT_CLASS,
              option.value === value ? "bg-foreground text-background" : "hover:bg-muted",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </FormField>
  );
}
