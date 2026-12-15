import { SITE_URL } from "@/constants/app/site";
import {
  MS_PER_MINUTE,
  NEEDS_LABEL_OVERRIDES,
  ORDINAL_LOCALE,
  ORDINAL_SUFFIXES,
  SIGN_OFF_COPY,
  TODAY_WALL_COPY,
  TODAY_WALL_DATE,
  YEAR_BAR,
} from "@/constants/landing/sections";
import { MS_PER_HOUR } from "@/constants/landing/today";
import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { templateImagePath } from "@/lib/app/routes";
import { yearPercent } from "@/lib/landing/today";
import { isFieldVisible } from "@/lib/templates/options";
import { parseDateKey, yearOfDateKey } from "@/lib/utils/date";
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

export function needsFact(definition: TemplateDefinition) {
  const needs = templateNeeds(definition);

  return `${TODAY_WALL_COPY.needsPrefix}${needs.length ? needs.join(TODAY_WALL_COPY.needsSeparator) : TODAY_WALL_COPY.needsNothing}`;
}

export function wallDate(todayKey: string) {
  return parseDateKey(todayKey).toLocaleDateString(TODAY_WALL_DATE.locale, TODAY_WALL_DATE.format);
}

export function ordinal(value: number) {
  const rule = new Intl.PluralRules(ORDINAL_LOCALE, { type: "ordinal" }).select(value);

  return `${value}${ORDINAL_SUFFIXES[rule]}`;
}

export function trailingSpan(count: number, columns: number) {
  const remainder = count % columns;

  return remainder === 0 ? columns : columns - remainder;
}

export function yearBar(todayKey: string) {
  const percent = yearPercent(todayKey);
  const filled = Math.min(YEAR_BAR.segments, Math.floor((percent / 100) * YEAR_BAR.segments));
  const bar = `${YEAR_BAR.filled.repeat(filled)}${YEAR_BAR.empty.repeat(YEAR_BAR.segments - filled)}`;
  const label = percent.toLocaleString(YEAR_BAR.percentLocale, { maximumFractionDigits: 1 });

  return YEAR_BAR.line(yearOfDateKey(todayKey), label, bar);
}

export function currentMinute(now: number = Date.now()) {
  return Math.floor(now / MS_PER_MINUTE);
}

export function formatCountdown(ms: number) {
  const minutes = Math.max(0, Math.ceil(ms / MS_PER_MINUTE));
  const hours = Math.floor(minutes / (MS_PER_HOUR / MS_PER_MINUTE));
  const rest = minutes % (MS_PER_HOUR / MS_PER_MINUTE);
  const hourPart = hours ? `${hours}${SIGN_OFF_COPY.hours} ` : "";

  return `${hourPart}${rest}${SIGN_OFF_COPY.minutes}`;
}

export function curlTemplateUrl(slug: string, timeZone: string) {
  const zone = encodeURIComponent(timeZone).replaceAll("%2F", "/");

  return `${SITE_URL}${templateImagePath(slug)}?${TEMPLATE_QUERY_KEYS.timeZone}=${zone}`;
}

export function stepSentence(sentences: readonly string[]) {
  return sentences.map((sentence) => sentence.trim()).filter(Boolean).join(" ");
}
