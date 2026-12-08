import { FormField } from "@/components/templates/fields/form-field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SelectControlProps } from "@/types/components/templates";

export function DropdownControl({ field, value, onChange }: SelectControlProps) {
  return (
    <FormField label={field.label} htmlFor={field.key} hint={field.hint}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={field.key} className="w-full data-[size=default]:h-10">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {field.options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}
