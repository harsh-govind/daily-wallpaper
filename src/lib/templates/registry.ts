import {
  CELL_STYLE_FIELDS,
  DEVICE_FIELDS,
  FOOTER_FIELDS,
  STYLE_FIELDS,
} from "@/constants/templates/shared/common-fields";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import type { TemplateDefinition, TemplateField } from "@/types/templates/definition";

export function findTemplateDefinition(slug: string): TemplateDefinition | null {
  return TEMPLATE_DEFINITIONS.find((template) => template.slug === slug) ?? null;
}

export function templateFields(definition: TemplateDefinition): TemplateField[] {
  return [
    ...definition.fields,
    ...FOOTER_FIELDS,
    ...STYLE_FIELDS,
    ...(definition.usesCells ? CELL_STYLE_FIELDS : []),
    ...DEVICE_FIELDS,
  ];
}
