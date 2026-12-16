import { FormField } from "@/components/templates/fields/form-field";
import { Input } from "@/components/ui/input";
import type { ColorControlProps } from "@/types/components/templates";

export function ColorControl({ field, value, onChange }: ColorControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <div className="flex items-center gap-3">
        <Input
          id={field.key}
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 w-14 cursor-pointer rounded-none p-1"
        />
        <span className="font-mono text-sm text-muted-foreground">{value}</span>
      </div>
    </FormField>
  );
}
