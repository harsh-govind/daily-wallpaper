import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { COMMON_FIELD_KEYS, FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { serializeOptionValues } from "@/lib/templates/options";
import type { OptionValues, TemplateField } from "@/types/templates/definition";
import type { FieldGroupEntry, StudioGroups } from "@/types/templates/studio";

export function groupFields(fields: TemplateField[]): FieldGroupEntry<TemplateField>[] {
  const groups = new Map<string, TemplateField[]>();

  for (const field of fields) {
    groups.set(field.group, [...(groups.get(field.group) ?? []), field]);
  }

  return [...groups].map(([title, entries]) => ({ title, fields: entries }));
}

export function buildTemplateQuery(
  fields: TemplateField[],
  values: OptionValues,
  defaults: OptionValues,
  timeZone: string,
) {
  const serialized = serializeOptionValues(values);
  const defaultSerialized = serializeOptionValues(defaults);
  const params = new URLSearchParams();

  for (const field of fields) {
    const value = serialized[field.key];

    if (value !== undefined && (field.type === "date" || value !== defaultSerialized[field.key])) {
      params.set(field.key, value);
    }
  }

  params.set(TEMPLATE_QUERY_KEYS.timeZone, timeZone);
  return params;
}

const STYLE_GROUPS: readonly string[] = [FIELD_GROUPS.backdrop, FIELD_GROUPS.dots];

export function splitStudioGroups(groups: FieldGroupEntry<TemplateField>[]): StudioGroups {
  const device = groups
    .filter((group) => group.title === FIELD_GROUPS.device)
    .map((group) => ({ ...group, fields: group.fields.filter((field) => field.key !== COMMON_FIELD_KEYS.screen) }));

  const photo = groups.filter((group) => group.title === FIELD_GROUPS.photo);
  const panel = photo.length ? groups.flatMap((group) => group.fields).filter((field) => field.key === COMMON_FIELD_KEYS.panel) : [];
  const fineTune = groups
    .filter((group) => STYLE_GROUPS.includes(group.title))
    .map((group) => ({ ...group, fields: group.fields.filter((field) => !panel.includes(field)) }));

  return {
    content: groups.filter(
      (group) =>
        group.title !== FIELD_GROUPS.colors && group.title !== FIELD_GROUPS.photo && group.title !== FIELD_GROUPS.device && !STYLE_GROUPS.includes(group.title),
    ),
    colors: groups.filter((group) => group.title === FIELD_GROUPS.colors),
    fineTune,
    photo: photo.map((group) => ({ ...group, fields: [...group.fields, ...panel] })),
    device,
  };
}

export function handoffValues(fields: TemplateField[], search: string): Record<string, string> {
  const keys = new Set(fields.map((field) => field.key));
  return Object.fromEntries([...new URLSearchParams(search)].filter(([key]) => keys.has(key)));
}
