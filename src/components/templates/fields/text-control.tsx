import { FormField } from "@/components/templates/fields/form-field";
import { Input } from "@/components/ui/input";
import { STUDIO_COPY } from "@/constants/templates/studio";
import type { TextControlProps } from "@/types/components/templates";

export function TextControl({ field, value, onChange, error }: TextControlProps) {
  return (
    <FormField label={field.required ? `${field.label}${STUDIO_COPY.requiredMark}` : field.label} htmlFor={field.key} hint={field.hint} error={error}>
      <Input
        id={field.key}
        value={value}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${field.key}-error` : undefined}
      />
    </FormField>
  );
}
