import { WEEK_AHEAD_PT, WEEK_COLUMNS_PT } from "@/constants/templates/week-ahead/weather";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { ForecastRow } from "@/types/templates/forecast";

export function renderWeekAhead(rows: ForecastRow[], footer: FooterLine[], context: TemplateRenderContext) {
  if (context.landscape) {
    return renderWeekColumns(rows, footer, context);
  }

  const px = (pt: number) => Math.round(pt * context.scale);
  const block = fitBlock(context.area, context.scale, rows.length * px(WEEK_AHEAD_PT.rowHeight), footerLineCount(footer, context), TEXT_AREA_PT.sideMargin);
  const rowHeight = Math.floor(block.height / rows.length);
  const barHeight = px(WEEK_AHEAD_PT.barHeight);
  const text = { fontSize: px(WEEK_AHEAD_PT.textSize), color: context.palette.text } as const;
  const small = { fontSize: px(WEEK_AHEAD_PT.smallSize), color: context.palette.muted } as const;

  return [
    <div key="week" style={{ position: "absolute", left: block.x, top: block.y, width: block.width, height: block.height, display: "flex", flexDirection: "column" }}>
      {rows.map((row) => (
        <div key={row.key} style={{ display: "flex", alignItems: "center", height: rowHeight, gap: px(WEEK_AHEAD_PT.columnGap) }}>
          <div style={{ display: "flex", flexDirection: "column", width: px(WEEK_AHEAD_PT.dayWidth) + px(30), flexShrink: 0 }}>
            <div style={{ display: "flex", ...text, fontWeight: 600 }}>{row.day}</div>
            <div style={{ display: "flex", ...small }}>{row.sky}</div>
          </div>
          <div style={{ display: "flex", width: px(WEEK_AHEAD_PT.rainWidth), flexShrink: 0, ...small, color: row.rainy ? context.palette.accent : context.palette.muted }}>
            {row.rain}
          </div>
          <div style={{ display: "flex", width: px(WEEK_AHEAD_PT.tempWidth), justifyContent: "flex-end", flexShrink: 0, ...text, color: context.palette.muted }}>
            {row.low}
          </div>
          <div style={{ display: "flex", flexGrow: 1, height: barHeight, borderRadius: barHeight, backgroundColor: context.palette.empty, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                display: "flex",
                left: `${row.from * 100}%`,
                width: `${Math.max(0.04, row.to - row.from) * 100}%`,
                height: barHeight,
                borderRadius: barHeight,
                backgroundImage: `linear-gradient(90deg, ${row.fromColor}, ${row.toColor})`,
              }}
            />
          </div>
          <div style={{ display: "flex", width: px(WEEK_AHEAD_PT.tempWidth), flexShrink: 0, ...text, fontWeight: 600 }}>{row.high}</div>
        </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}

/** One column per day, warmest at the top, for wide screens. */
function renderWeekColumns(rows: ForecastRow[], footer: FooterLine[], context: TemplateRenderContext) {
  const pt = WEEK_COLUMNS_PT;
  const px = (points: number) => Math.round(points * context.scale);
  const block = fitBlock(context.area, context.scale, px(pt.height), footerLineCount(footer, context), TEXT_AREA_PT.sideMargin);
  const small = { fontSize: px(pt.smallSize), color: context.palette.muted } as const;
  const barWidth = px(pt.barWidth);

  return [
    <div key="week" style={{ position: "absolute", left: block.x, top: block.y, width: block.width, height: block.height, display: "flex" }}>
      {rows.map((row) => (
        <div
          key={row.key}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", flexGrow: 1, flexBasis: 0, height: block.height, gap: px(pt.gap) }}
        >
          <div style={{ display: "flex", fontSize: px(pt.daySize), fontWeight: 600, color: context.palette.text }}>{row.day}</div>
          <div style={{ display: "flex", ...small }}>{row.sky}</div>
          <div style={{ display: "flex", marginTop: px(pt.gap), fontSize: px(pt.tempSize), fontWeight: 600, color: context.palette.text }}>{row.high}</div>
          <div style={{ display: "flex", position: "relative", flexGrow: 1, width: barWidth, borderRadius: barWidth, backgroundColor: context.palette.empty }}>
            <div
              style={{
                position: "absolute",
                display: "flex",
                left: 0,
                bottom: `${row.from * 100}%`,
                width: barWidth,
                height: `${Math.max(0.06, row.to - row.from) * 100}%`,
                borderRadius: barWidth,
                backgroundImage: `linear-gradient(0deg, ${row.fromColor}, ${row.toColor})`,
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: px(pt.tempSize), color: context.palette.muted }}>{row.low}</div>
          <div style={{ display: "flex", ...small, color: row.rainy ? context.palette.accent : context.palette.muted }}>{row.rain}</div>
        </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
