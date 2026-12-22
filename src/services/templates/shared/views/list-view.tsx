import { LIST_VIEW_PT } from "@/constants/templates/shared/charts";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { ListRow } from "@/types/templates/charts";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderListView(rows: ListRow[], footer: FooterLine[], context: TemplateRenderContext) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const halfWidth = (context.area.width - px(TEXT_AREA_PT.sideMargin * 2 + LIST_VIEW_PT.columnGap)) / 2;
  const columnCount = context.landscape && rows.length > 3 && halfWidth >= px(LIST_VIEW_PT.minColumnWidth) ? 2 : 1;
  const clip = context.landscape
    ? ({ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } as const)
    : ({ display: "flex" } as const);
  const perColumn = Math.ceil(rows.length / columnCount);
  const block = fitBlock(
    context.area,
    context.scale,
    perColumn * px(LIST_VIEW_PT.rowHeight),
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const rowHeight = Math.floor(block.height / Math.max(1, perColumn));
  const columns = Array.from({ length: columnCount }, (_, index) => rows.slice(index * perColumn, (index + 1) * perColumn));
  const columnWidth = Math.floor((block.width - (columnCount - 1) * px(LIST_VIEW_PT.columnGap)) / columnCount);
  const shrink = Math.min(1, rowHeight / px(LIST_VIEW_PT.rowHeight));
  const size = (pt: number) => Math.round(px(pt) * shrink);

  return [
    <div
      key="list"
      style={{ position: "absolute", left: block.x, top: block.y, width: block.width, height: block.height, display: "flex", justifyContent: "space-between" }}
    >
      {columns.map((column, columnIndex) => (
      <div key={columnIndex} style={{ display: "flex", flexDirection: "column", width: columnWidth }}>
      {column.map((row, index) => (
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
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0, gap: px(3), ...(context.landscape ? { flexBasis: 0 } : {}) }}>
            <div style={{ ...clip, fontSize: size(LIST_VIEW_PT.titleSize), fontWeight: row.emphasis ? 600 : 400, color: context.palette.text }}>
              {row.title}
            </div>
            {row.detail ? (
              <div style={{ ...clip, fontSize: size(LIST_VIEW_PT.detailSize), color: context.palette.muted }}>{row.detail}</div>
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
      </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
