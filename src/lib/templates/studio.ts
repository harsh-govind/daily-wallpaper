import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { serializeOptionValues } from "@/lib/templates/options";
import type { OptionValues, TemplateField } from "@/types/templates/definition";
import type { FieldGroupEntry } from "@/types/templates/studio";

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

export function distributeGroups<F>(groups: FieldGroupEntry<F>[], columns: number): FieldGroupEntry<F>[][] {
  const result: FieldGroupEntry<F>[][] = Array.from({ length: Math.max(1, columns) }, () => []);
  const heights = result.map(() => 0);

  for (const group of groups) {
    const shortest = heights.indexOf(Math.min(...heights));
    result[shortest].push(group);
    heights[shortest] += group.fields.length + 1;
  }

  return result.filter((column) => column.length);
}

export function handoffValues(fields: TemplateField[], search: string): Record<string, string> {
  const keys = new Set(fields.map((field) => field.key));
  return Object.fromEntries([...new URLSearchParams(search)].filter(([key]) => keys.has(key)));
}
