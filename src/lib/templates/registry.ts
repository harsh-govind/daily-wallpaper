import {
  CELL_STYLE_FIELDS,
  COMMON_FIELD_KEYS,
  DEVICE_FIELDS,
  FOOTER_FIELDS,
  STYLE_FIELDS,
} from "@/constants/templates/shared/common-fields";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import type { TemplateDefinition, TemplateField } from "@/types/templates/definition";

export function findTemplateDefinition(slug: string): TemplateDefinition | null {
  return TEMPLATE_DEFINITIONS.find((template) => template.slug === slug) ?? null;
}

function styleFieldsFor(definition: TemplateDefinition): TemplateField[] {
  return STYLE_FIELDS.map((field) =>
    field.key === COMMON_FIELD_KEYS.panel && field.type === "toggle"
      ? { ...field, defaultValue: definition.usesCells }
      : field,
  );
}

export function templateFields(definition: TemplateDefinition): TemplateField[] {
  return [
    ...definition.fields,
    ...FOOTER_FIELDS,
    ...styleFieldsFor(definition),
    ...(definition.usesCells ? CELL_STYLE_FIELDS : []),
    ...DEVICE_FIELDS,
  ];
}
