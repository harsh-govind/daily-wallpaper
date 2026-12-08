import { FormField } from "@/components/templates/fields/form-field";
import { Textarea } from "@/components/ui/textarea";
import type { TextAreaControlProps } from "@/types/components/templates";

export function TextAreaControl({ field, value, onChange }: TextAreaControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <Textarea
        id={field.key}
        value={value}
        rows={4}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </FormField>
  );
}
