import { FormField } from "@/components/templates/fields/form-field";
import { Slider } from "@/components/ui/slider";
import type { NumberControlProps } from "@/types/components/templates";

export function NumberControl({ field, value, onChange }: NumberControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <div className="flex items-center gap-4">
        <Slider
          id={field.key}
          aria-label={field.label}
          min={field.min}
          max={field.max}
          step={field.step}
          value={[value]}
          onValueChange={([next]) => onChange(next)}
        />
        <span className="w-14 shrink-0 text-right text-sm font-medium tabular-nums">
          {value}
          {field.unit ?? ""}
        </span>
      </div>
    </FormField>
  );
}
