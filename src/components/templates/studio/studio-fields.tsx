import { FieldControl } from "@/components/templates/fields/field-control";
import { STUDIO_COPY } from "@/constants/templates/studio";
import type { StudioFieldsProps } from "@/types/components/templates";

export function StudioFields({ groups, values, onChange, hideTitles = false, invalidKey }: StudioFieldsProps) {
  return groups.map((group) => (
    <section key={group.title} aria-label={group.title} className="flex flex-col gap-5">
      {hideTitles ? null : <h2 className="text-base font-semibold">{group.title}</h2>}
      {group.fields.map((field) => (
        <FieldControl
          key={field.key}
          field={field}
          value={values[field.key] ?? field.defaultValue}
          onChange={(value) => onChange(field.key, value)}
          error={field.key === invalidKey ? STUDIO_COPY.fieldMissing : undefined}
        />
      ))}
    </section>
  ));
}
