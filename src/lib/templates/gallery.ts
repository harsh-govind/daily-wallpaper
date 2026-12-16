import { GALLERY_COPY, GALLERY_NUMBER_DIGITS } from "@/constants/templates/gallery";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templateNeeds } from "@/lib/landing/sections";
import type { TemplateDefinition } from "@/types/templates/definition";

export function indexNumber(position: number) {
  return String(position).padStart(GALLERY_NUMBER_DIGITS, "0");
}

export function templateNumber(template: TemplateDefinition) {
  return indexNumber(TEMPLATE_DEFINITIONS.findIndex((entry) => entry.slug === template.slug) + 1);
}

export function templateRange() {
  return `${indexNumber(1)}${GALLERY_COPY.rangeSeparator}${indexNumber(TEMPLATE_DEFINITIONS.length)}`;
}

export function needsCaption(template: TemplateDefinition) {
  const needs = templateNeeds(template);

  if (!needs.length) {
    return GALLERY_COPY.needsNothing;
  }

  const head = needs.slice(0, -1).join(GALLERY_COPY.needsSeparator);
  const last = needs[needs.length - 1];

  return `${GALLERY_COPY.needsPrefix}${head ? `${head}${GALLERY_COPY.needsLast}${last}` : last}`;
}

export function sectionRange(templates: TemplateDefinition[]) {
  if (!templates.length) {
    return null;
  }

  const first = templateNumber(templates[0]);
  const last = templateNumber(templates[templates.length - 1]);

  return Number(last) - Number(first) + 1 === templates.length
    ? `${first}${GALLERY_COPY.rangeSeparator}${last}`
    : null;
}
