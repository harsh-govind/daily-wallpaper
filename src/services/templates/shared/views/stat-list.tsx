import { LIFE_NUMBERS_PT } from "@/constants/templates/life-numbers/stats";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { StatRow } from "@/types/templates/stats";

export function renderStatList(rows: StatRow[], footer: FooterLine[], context: TemplateRenderContext) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const rowHeight = px(LIFE_NUMBERS_PT.valueSize + LIFE_NUMBERS_PT.labelGap + LIFE_NUMBERS_PT.labelSize);
  const contentHeight = rows.length * rowHeight + (rows.length - 1) * px(LIFE_NUMBERS_PT.rowGap);
  const block = fitBlock(
    context.area,
    context.scale,
    contentHeight,
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const longest = Math.max(...rows.map((row) => row.value.length));
  const valueSize = Math.min(
    px(LIFE_NUMBERS_PT.valueSize),
    Math.floor(block.width / Math.max(1, longest * 0.6)),
    Math.floor((block.height / rows.length) * 0.6),
  );

  return [
    <div
      key="stats"
      style={{
        position: "absolute",
        left: block.x,
        top: block.y,
        width: block.width,
        height: block.height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {rows.map((row) => (
        <div key={row.label} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              fontSize: valueSize,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: -Math.round(valueSize * 0.02),
              color: context.palette.text,
              fontFamily: context.serifFamily,
            }}
          >
            {row.value}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: px(LIFE_NUMBERS_PT.labelGap),
              fontSize: px(LIFE_NUMBERS_PT.labelSize),
              letterSpacing: px(1.2),
              color: context.palette.accent,
              fontWeight: 600,
            }}
          >
            {row.label.toUpperCase()}
          </div>
        </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
