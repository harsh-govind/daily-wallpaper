import { SHEET_LOCALE, SHEET_STACK_PIN_RATIO, SHEET_STACK_TIMELINE, SHEET_TEMPLATES_COPY } from "@/constants/landing/sheet";
import { dailyThumbnailPath, templatePath } from "@/lib/app/routes";
import { templateNeeds } from "@/lib/landing/sections";
import { daysInYear } from "@/lib/landing/today";
import { addDays, dayOfYear, parseDateKey, yearOfDateKey } from "@/lib/utils/date";
import type { SheetCard, SheetCardsInput, SheetDay, SheetSheets } from "@/types/landing/sheet";
import type { TemplateDefinition } from "@/types/templates/definition";

function format(dateKey: string, options: Intl.DateTimeFormatOptions) {
  return parseDateKey(dateKey).toLocaleDateString(SHEET_LOCALE, { ...options, timeZone: "UTC" });
}

export function sheetDay(dateKey: string): SheetDay {
  const year = yearOfDateKey(dateKey);
  const total = daysInYear(year);
  const ordinal = dayOfYear(dateKey);

  return {
    key: dateKey,
    day: Number(dateKey.slice(8, 10)),
    weekday: format(dateKey, { weekday: "long" }),
    weekdayShort: format(dateKey, { weekday: "short" }),
    month: format(dateKey, { month: "long" }),
    year,
    dayOfYear: ordinal,
    daysInYear: total,
    percent: Math.floor((ordinal / total) * 1000) / 10,
    stamp: `${dateKey.slice(8, 10)}.${dateKey.slice(5, 7)}.${year}`,
    longDate: format(dateKey, { weekday: "long", day: "numeric", month: "long" }),
  };
}

export function sheetSheets(todayKey: string): SheetSheets {
  return {
    today: sheetDay(todayKey),
    yesterday: sheetDay(addDays(todayKey, -1)),
    tomorrow: sheetDay(addDays(todayKey, 1)),
  };
}

export function formatPercent(percent: number) {
  return percent.toLocaleString(SHEET_LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function sheetCard(definition: TemplateDefinition, todayKey: string): SheetCard {
  return {
    slug: definition.slug,
    name: definition.name,
    href: templatePath(definition.slug),
    image: dailyThumbnailPath(definition.slug, todayKey),
    needs: SHEET_TEMPLATES_COPY.needs(templateNeeds(definition)),
  };
}

export function sheetCards({ definitions, slugs, todayKey }: SheetCardsInput): SheetCard[] {
  return slugs.flatMap((slug) => {
    const definition = definitions.find((item) => item.slug === slug);

    return definition ? [sheetCard(definition, todayKey)] : [];
  });
}

export function indexNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function stepSentence(sentences: readonly string[]) {
  return sentences.map((sentence) => sentence.trim()).filter(Boolean).join(" ");
}

export function stackTimeline(index: number) {
  return `${SHEET_STACK_TIMELINE}-${index}`;
}

export function stackScope(count: number) {
  return Array.from({ length: count }, (_, index) => stackTimeline(index)).join(", ");
}

export function stickyTop(viewportHeight: number, height: number) {
  return Math.min(0, Math.round(viewportHeight * SHEET_STACK_PIN_RATIO - height));
}
