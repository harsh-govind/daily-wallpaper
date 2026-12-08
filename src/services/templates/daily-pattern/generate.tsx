import { DAILY_PATTERN_FIELD_KEYS } from "@/constants/templates/daily-pattern/definition";
import { PATTERN_STYLES } from "@/constants/templates/daily-pattern/pattern";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { patternTiles } from "@/lib/templates/pattern";
import { formatLongDate } from "@/lib/utils/date";
import { renderPattern } from "@/services/templates/daily-pattern/view";
import type { PatternTile } from "@/types/templates/pattern";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const style = oneOf(options.string(DAILY_PATTERN_FIELD_KEYS.style), PATTERN_STYLES, "truchet");
  const seed = `${options.string(DAILY_PATTERN_FIELD_KEYS.seed).trim().toLowerCase()}:${context.todayKey}:${style}`;
  const columns = Math.round(options.number(DAILY_PATTERN_FIELD_KEYS.density)) || 9;
  const tiles = (columnCount: number, rowCount: number): PatternTile[] =>
    patternTiles(seed, columnCount, rowCount);
  const footer: FooterLine[] = options.boolean(DAILY_PATTERN_FIELD_KEYS.caption)
    ? [{ text: formatLongDate(context.todayKey), tone: "primary" }]
    : [];

  return {
    ok: true,
    fileLabel: `pattern-${context.todayKey}`,
    render: (renderContext) =>
      renderPattern(
        style,
        tiles,
        columns,
        options.string(DAILY_PATTERN_FIELD_KEYS.coverage) === "full",
        footer,
        renderContext,
      ),
  };
}

export const DAILY_PATTERN_SERVER_MODULE: TemplateServerModule = { generate };
