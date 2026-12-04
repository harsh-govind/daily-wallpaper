import { FormField } from "@/components/templates/fields/form-field";
import { FIELD_INPUT_CLASS } from "@/constants/templates/fields";
import type { TextControlProps } from "@/types/components/templates";

export function TextControl({ field, value, onChange }: TextControlProps) {
  return (
    <FormField label={field.required ? `${field.label} *` : field.label} htmlFor={field.key} hint={field.hint}>
      <input
        id={field.key}
        value={value}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        className={FIELD_INPUT_CLASS}
      />
    </FormField>
  );
}
