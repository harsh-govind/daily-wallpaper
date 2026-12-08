import { FormField } from "@/components/templates/fields/form-field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { SelectControlProps } from "@/types/components/templates";

export function SegmentedControl({ field, value, onChange }: SelectControlProps) {
  return (
    <FormField label={field.label} hint={field.hint}>
      <ToggleGroup
        type="single"
        variant="outline"
        spacing={0}
        value={value}
        onValueChange={(next) => next && onChange(next)}
        aria-label={field.label}
        className="w-full"
      >
        {field.options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value} className="h-9 flex-1 shrink text-xs">
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </FormField>
  );
}
