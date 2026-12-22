import { TEMPLATE_CATEGORIES } from "@/constants/templates/categories";
import { GALLERY_COPY, GALLERY_PARAMS, NEEDS_LABEL_OVERRIDES } from "@/constants/templates/gallery";
import { COMMON_FIELD_KEYS, DEVICE_KIND_OPTIONS } from "@/constants/templates/shared/common-fields";
import { isFieldVisible } from "@/lib/templates/options";
import type { DeviceKind } from "@/types/devices/device";
import type { OptionValues, TemplateDefinition, TemplateField } from "@/types/templates/definition";
import type { GalleryCategory, GalleryDevice, GalleryFilter } from "@/types/templates/gallery";

function isInputField(field: TemplateField) {
  return field.type === "text" || field.type === "date" || field.type === "textarea";
}

function isRequired(field: TemplateField) {
  return (field.type === "text" || field.type === "date") && field.required === true;
}

function hasSampleInput(field: TemplateField, sample: OptionValues) {
  return field.defaultValue === "" && String(sample[field.key] ?? "").trim() !== "";
}

export function needsPhrase(label: string) {
  const override = NEEDS_LABEL_OVERRIDES[label];

  if (override) {
    return override;
  }

  const [first] = label.split(" ");
  const keepCase = /[A-Z]/.test(first.slice(1));

  return keepCase ? label : `${label.charAt(0).toLowerCase()}${label.slice(1)}`;
}

export function templateNeeds(definition: TemplateDefinition): string[] {
  const defaults: OptionValues = Object.fromEntries(
    definition.fields.map((field) => [field.key, field.defaultValue]),
  );
  const sample = definition.sampleValues ?? {};

  return definition.fields
    .filter((field) => isInputField(field) && isFieldVisible(field, defaults))
    .filter((field) => isRequired(field) || hasSampleInput(field, sample))
    .map((field) => needsPhrase(field.label));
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

export function parseGalleryCategory(value: string | null | undefined): GalleryCategory {
  return TEMPLATE_CATEGORIES.find((category) => category.id === value)?.id ?? "all";
}

/** Every word of the search has to appear somewhere in the template's own copy. */
export function filterTemplates(templates: readonly TemplateDefinition[], { query, category }: GalleryFilter) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return templates.filter((template) => {
    if (category !== "all" && template.category !== category) {
      return false;
    }

    const label = TEMPLATE_CATEGORIES.find((entry) => entry.id === template.category)?.label ?? "";
    const haystack = `${template.name} ${template.tagline} ${template.description} ${label}`.toLowerCase();

    return words.every((word) => haystack.includes(word));
  });
}

export function parseDeviceKind(value: string | null | undefined, fallback: DeviceKind): DeviceKind {
  return DEVICE_KIND_OPTIONS.find((option) => option.value === value)?.value ?? fallback;
}

export function galleryHref(path: string, { query, category }: GalleryFilter, device?: GalleryDevice) {
  const params = new URLSearchParams();

  if (query.trim()) {
    params.set(GALLERY_PARAMS.query, query.trim());
  }

  if (category !== "all") {
    params.set(GALLERY_PARAMS.category, category);
  }

  if (device && device.kind !== device.defaultKind) {
    params.set(COMMON_FIELD_KEYS.screen, device.kind);
  }

  return params.size ? `${path}?${params}` : path;
}
