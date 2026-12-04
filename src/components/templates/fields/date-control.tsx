import { FormField } from "@/components/templates/fields/form-field";
import { FIELD_INPUT_CLASS } from "@/constants/templates/fields";
import type { DateControlProps } from "@/types/components/templates";

export function DateControl({ field, value, onChange }: DateControlProps) {
  return (
    <FormField label={field.required ? `${field.label} *` : field.label} htmlFor={field.key} hint={field.hint}>
      <input
        id={field.key}
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={FIELD_INPUT_CLASS}
      />
    </FormField>
  );
}
