import { FormField } from "@/components/templates/fields/form-field";
import type { NumberControlProps } from "@/types/components/templates";

export function NumberControl({ field, value, onChange }: NumberControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <div className="flex items-center gap-3">
        <input
          id={field.key}
          type="range"
          min={field.min}
          max={field.max}
          step={field.step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full accent-foreground"
        />
        <span className="w-14 shrink-0 text-right text-sm tabular-nums text-muted-foreground">
          {value}
          {field.unit ?? ""}
        </span>
      </div>
    </FormField>
  );
}
