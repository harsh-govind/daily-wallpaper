import { WEEK_AHEAD_PT } from "@/constants/templates/week-ahead/weather";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { ForecastRow } from "@/types/templates/forecast";

export function renderWeekAhead(rows: ForecastRow[], footer: FooterLine[], context: TemplateRenderContext) {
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
