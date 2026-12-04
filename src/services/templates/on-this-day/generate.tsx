import { ON_THIS_DAY_FIELD_KEYS } from "@/constants/templates/on-this-day/definition";
import {
  ON_THIS_DAY_KINDS,
  ON_THIS_DAY_MODERN_FROM,
  ON_THIS_DAY_SAMPLE,
  ON_THIS_DAY_SAMPLE_DATE,
} from "@/constants/templates/on-this-day/sample";
import { TEXT_ALIGNS, TEXT_FIELD_KEYS, TEXT_FONTS, TEXT_SIZES } from "@/constants/templates/shared/text";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { rotationIndex } from "@/lib/templates/rotation";
import { formatMonthLong, yearOfDateKey } from "@/lib/utils/date";
import { fetchOnThisDay } from "@/services/templates/sources/wikipedia";
import { renderTextBlock } from "@/services/templates/shared/views/text-block";
import type {
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { OnThisDayEntry } from "@/types/templates/sources";

function matchesEra(entry: OnThisDayEntry, era: string) {
  if (era === "modern") return entry.year >= ON_THIS_DAY_MODERN_FROM;
  if (era === "classic") return entry.year < ON_THIS_DAY_MODERN_FROM;
  return true;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const kind = oneOf(options.string(ON_THIS_DAY_FIELD_KEYS.kind), ON_THIS_DAY_KINDS, "selected");
  const era = options.string(ON_THIS_DAY_FIELD_KEYS.era);
  const shownDate = context.sample ? ON_THIS_DAY_SAMPLE_DATE : context.todayKey;
  const [, month, day] = shownDate.split("-");
  let entry: OnThisDayEntry | undefined = ON_THIS_DAY_SAMPLE;

  if (!context.sample) {
    const entries = await fetchOnThisDay(kind, month, day);

    if (!entries) {
      return { ok: false, status: 502, error: "Wikipedia didn't answer. Try again in a minute." };
    }

    const pool = entries.filter((candidate) => matchesEra(candidate, era));
    entry = pool[rotationIndex(context.todayKey, pool.length, "daily", kind)];
  }

  if (!entry) {
    return { ok: false, status: 404, error: "Nothing recorded for today in that era. Try another." };
  }

  const shown = entry;
  const dateLabel = `${formatMonthLong(shownDate)} ${Number(day)}`;
  const eyebrow = kind === "births" ? `Born ${dateLabel}, ${shown.year}` : `${dateLabel}, ${shown.year}`;

  return {
    ok: true,
    fileLabel: `on-this-day-${month}-${day}`,
    render: (renderContext) =>
      renderTextBlock(
        {
          eyebrow,
          body: shown.text,
          attribution: `${yearOfDateKey(context.todayKey) - shown.year} years ago`,
          font: oneOf(options.string(TEXT_FIELD_KEYS.font), TEXT_FONTS, "serif"),
          size: oneOf(options.string(TEXT_FIELD_KEYS.size), TEXT_SIZES, "auto"),
          align: oneOf(options.string(TEXT_FIELD_KEYS.align), TEXT_ALIGNS, "left"),
        },
        [],
        renderContext,
      ),
  };
}

export const ON_THIS_DAY_SERVER_MODULE: TemplateServerModule = { generate };
