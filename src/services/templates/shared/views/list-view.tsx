import { LIST_VIEW_PT } from "@/constants/templates/shared/charts";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { ListRow } from "@/types/templates/charts";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderListView(rows: ListRow[], footer: FooterLine[], context: TemplateRenderContext) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const block = fitBlock(
    context.area,
    context.scale,
    rows.length * px(LIST_VIEW_PT.rowHeight),
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const rowHeight = Math.floor(block.height / Math.max(1, rows.length));
  const shrink = Math.min(1, rowHeight / px(LIST_VIEW_PT.rowHeight));
  const size = (pt: number) => Math.round(px(pt) * shrink);

  return [
    <div
      key="list"
      style={{ position: "absolute", left: block.x, top: block.y, width: block.width, height: block.height, display: "flex", flexDirection: "column" }}
    >
      {rows.map((row, index) => (
        <div
          key={row.key}
          style={{
            display: "flex",
            alignItems: "center",
            height: rowHeight,
            gap: px(LIST_VIEW_PT.gap),
            borderTop: index ? `${Math.max(1, px(0.5))}px solid ${context.palette.empty}` : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              width: px(LIST_VIEW_PT.leadingWidth),
              flexShrink: 0,
              fontSize: size(LIST_VIEW_PT.leadingSize),
              fontWeight: 600,
              letterSpacing: px(1),
              color: row.emphasis ? context.palette.accent : context.palette.muted,
            }}
          >
            {row.leading.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0, gap: px(3) }}>
            <div style={{ display: "flex", fontSize: size(LIST_VIEW_PT.titleSize), fontWeight: row.emphasis ? 600 : 400, color: context.palette.text }}>
              {row.title}
            </div>
            {row.detail ? (
              <div style={{ display: "flex", fontSize: size(LIST_VIEW_PT.detailSize), color: context.palette.muted }}>{row.detail}</div>
            ) : null}
          </div>
          <div
            style={{
              display: "flex",
              flexShrink: 0,
              fontSize: size(LIST_VIEW_PT.trailingSize),
              color: row.emphasis ? context.palette.accent : context.palette.muted,
              fontWeight: row.emphasis ? 600 : 400,
            }}
          >
            {row.trailing}
          </div>
        </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
