import { TEMPLATE_STORAGE_PREFIX } from "@/constants/templates/studio";
import type { OptionValues } from "@/types/templates/definition";

function isOptionValues(value: unknown): value is OptionValues {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every((entry) => ["string", "number", "boolean"].includes(typeof entry))
  );
}

export function readStoredValues(slug: string): OptionValues {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(TEMPLATE_STORAGE_PREFIX + slug) ?? "null");
    return isOptionValues(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function saveStoredValues(slug: string, values: OptionValues) {
  try {
    localStorage.setItem(TEMPLATE_STORAGE_PREFIX + slug, JSON.stringify(values));
  } catch {
    return;
  }
}
