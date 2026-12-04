import { FormField } from "@/components/templates/fields/form-field";
import type { TextAreaControlProps } from "@/types/components/templates";

export function TextAreaControl({ field, value, onChange }: TextAreaControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <textarea
        id={field.key}
        value={value}
        rows={4}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      />
    </FormField>
  );
}
