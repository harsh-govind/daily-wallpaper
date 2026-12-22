import { UUID_PATTERN } from "@/constants/wallpapers/saved";
import { addDays, addYears, isDateKey } from "@/lib/utils/date";
import type {
  OptionValue,
  OptionValues,
  TemplateField,
} from "@/types/templates/definition";

const RELATIVE_DATE_PATTERN = /^([+-])(\d+)([dy])$/;
const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

export function resolveDateToken(value: string, todayKey: string): string {
  if (value === "today") {
    return todayKey;
  }

  const relative = value.match(RELATIVE_DATE_PATTERN);

  if (relative) {
    const amount = Number(relative[2]) * (relative[1] === "-" ? -1 : 1);
    return relative[3] === "d" ? addDays(todayKey, amount) : addYears(todayKey, amount);
  }

  return value;
}

export function defaultOptionValues(fields: TemplateField[], todayKey: string): OptionValues {
  return Object.fromEntries(
    fields.map((field) => [
      field.key,
      field.type === "date" ? resolveDateToken(field.defaultValue, todayKey) : field.defaultValue,
    ]),
  );
}

function parseFieldValue(field: TemplateField, raw: string | null, todayKey: string): OptionValue {
  const fallback =
    field.type === "date" ? resolveDateToken(field.defaultValue, todayKey) : field.defaultValue;

  if (raw === null) {
    return fallback;
  }

  switch (field.type) {
    case "select":
      return field.options.some((option) => option.value === raw) ? raw : fallback;
    case "text": {
      const value = raw.trim().slice(0, field.maxLength);
      return field.pattern && value && !new RegExp(field.pattern, "i").test(value)
        ? fallback
        : value;
    }
    case "textarea":
      return raw.slice(0, field.maxLength);
    case "number": {
      const value = Number(raw);
      return Number.isFinite(value) ? Math.min(field.max, Math.max(field.min, value)) : fallback;
    }
    case "date":
      return isDateKey(raw) ? raw : fallback;
    case "toggle":
      return raw === "1" || raw === "true";
    case "photo":
      return UUID_PATTERN.test(raw) ? raw.toLowerCase() : fallback;
    case "color":
      return HEX_COLOR_PATTERN.test(raw) ? raw.toLowerCase() : fallback;
  }
}

function rawFieldValue(field: TemplateField, params: URLSearchParams) {
  const raw = params.get(field.key);

  if (raw !== null || !field.legacyKey) {
    return raw;
  }

  const legacy = params.get(field.legacyKey);
  return field.type === "select" && !field.options.some((option) => option.value === legacy) ? null : legacy;
}

export function parseOptionValues(
  fields: TemplateField[],
  params: URLSearchParams,
  todayKey: string,
): OptionValues {
  return Object.fromEntries(
    fields.map((field) => [field.key, parseFieldValue(field, rawFieldValue(field, params), todayKey)]),
  );
}

export function presentOptionValues(
  fields: TemplateField[],
  params: URLSearchParams,
  todayKey: string,
): OptionValues {
  return parseOptionValues(
    fields.filter((field) => params.has(field.key)),
    params,
    todayKey,
  );
}

export function serializeOptionValues(values: OptionValues): Record<string, string> {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      typeof value === "boolean" ? (value ? "1" : "0") : String(value),
    ]),
  );
}

export function isFieldVisible(field: TemplateField, values: OptionValues) {
  if (!field.showWhen) {
    return true;
  }

  const current = String(values[field.showWhen.key]);
  const expected = field.showWhen.equals;

  return Array.isArray(expected) ? expected.includes(current) : current === expected;
}

export function missingRequiredField(fields: TemplateField[], values: OptionValues) {
  return fields.find(
    (field) =>
      (field.type === "text" || field.type === "date") &&
      field.required &&
      isFieldVisible(field, values) &&
      !String(values[field.key] ?? "").trim(),
  );
}

export class OptionReader {
  constructor(private readonly values: OptionValues) {}

  string(key: string): string {
    return String(this.values[key] ?? "");
  }

  number(key: string): number {
    return Number(this.values[key] ?? 0);
  }

  boolean(key: string): boolean {
    return this.values[key] === true;
  }

  all(): OptionValues {
    return this.values;
  }
}

export function oneOf<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return allowed.find((candidate) => candidate === value) ?? fallback;
}

export function sampleOptionValues(fields: TemplateField[], sample: OptionValues, todayKey: string): OptionValues {
  const resolved = Object.fromEntries(
    Object.entries(sample).map(([key, value]) => {
      const field = fields.find((candidate) => candidate.key === key);
      return [key, field?.type === "date" && typeof value === "string" ? resolveDateToken(value, todayKey) : value];
    }),
  );

  return { ...defaultOptionValues(fields, todayKey), ...resolved };
}
