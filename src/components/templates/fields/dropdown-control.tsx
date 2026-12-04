import { FormField } from "@/components/templates/fields/form-field";
import { FIELD_INPUT_CLASS } from "@/constants/templates/fields";
import type { SelectControlProps } from "@/types/components/templates";

export function DropdownControl({ field, value, onChange }: SelectControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <select
        id={field.key}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={FIELD_INPUT_CLASS}
      >
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
