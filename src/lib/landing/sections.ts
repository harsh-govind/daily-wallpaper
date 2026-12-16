import { NEEDS_LABEL_OVERRIDES } from "@/constants/landing/sheet";
import { isFieldVisible } from "@/lib/templates/options";
import type { OptionValues, TemplateDefinition, TemplateField } from "@/types/templates/definition";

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
