import { FormField } from "@/components/templates/fields/form-field";
import { Segmented } from "@/components/ui/segmented";
import type { SelectControlProps } from "@/types/components/templates";

export function SegmentedControl({ field, value, onChange }: SelectControlProps) {
  const labelId = `${field.key}-label`;

  return (
    <FormField label={field.label} labelId={labelId} hint={field.hint}>
      <Segmented value={value} onValueChange={onChange} options={field.options} labelledBy={labelId} />
    </FormField>
  );
}
