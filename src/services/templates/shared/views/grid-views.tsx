import { WEEKDAY_INITIALS } from "@/constants/templates/shared/ranges";
import { LANDSCAPE } from "@/constants/wallpaper/landscape";
import { arrangeFlow, arrangeWeeks, autoColumns, groupByMonth } from "@/lib/templates/day-cells";
import { landscapeGridShape, landscapeWidthRatio } from "@/lib/wallpaper/landscape";
import { computeFooter, fitDotGrid, fitMonthsGrid } from "@/lib/wallpaper/layout";
import { renderCell } from "@/services/templates/shared/views/cell";
import { besideFooter, footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { DayEntry } from "@/types/templates/days";
import type { DayLayout } from "@/types/templates/ranges";
import type { FooterLine, GridCell, TemplateRenderContext } from "@/types/templates/render";
import type { GridArrange } from "@/types/wallpaper/landscape";

export function renderCellGrid(
  cells: GridCell[],
  columns: number,
  footer: FooterLine[],
  context: TemplateRenderContext,
  arrange: GridArrange = "lines",
) {
  const footerLines = footerLineCount(footer, context);
  const widthRatio = context.landscape ? landscapeWidthRatio(context.widthRatio) : context.widthRatio;
  const maxPitch = context.landscape ? Math.round((cells.length <= LANDSCAPE.fewCells ? LANDSCAPE.fewCellsPitchPt : LANDSCAPE.maxPitchPt) * context.scale) : undefined;
  const shape = context.landscape
    ? landscapeGridShape({
        count: cells.length,
        columns,
        arrange,
        width: context.area.width * widthRatio,
        height: context.area.height - computeFooter(context.scale, footerLines, 0).height,
        maxPitch: maxPitch ?? Infinity,
      })
    : null;
  const grid = fitDotGrid({
    area: context.area,
    screenWidth: context.area.width,
    scale: context.scale,
    count: cells.length,
    columns: shape?.columns ?? columns,
    rows: shape?.rows,
    maxPitch,
    widthRatio,
    dotRatio: context.dotRatio,
    footerLines,
  });
  const slot = (index: number) =>
    shape?.byColumn
      ? { column: Math.floor(index / grid.rows), row: index % grid.rows }
      : { column: index % grid.columns, row: Math.floor(index / grid.columns) };

  return [
    ...cells.flatMap((cell, index) =>
      cell
        ? renderCell(
            cell,
            {
              x: grid.x + slot(index).column * grid.pitch,
              y: grid.y + slot(index).row * grid.pitch,
              size: grid.dot,
              gap: grid.gap,
            },
            context,
          )
        : [],
    ),
    renderFooter(grid.footer, footer, context),
  ];
}

export function renderDays(
  days: DayEntry[],
  layout: DayLayout,
  weekStart: number,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  if (layout === "weeks") {
    return renderCellGrid(arrangeWeeks(days, weekStart), 7, footer, context);
  }

  if (layout === "months") {
    return renderMonths(days, weekStart, footer, context);
  }

  return renderCellGrid(arrangeFlow(days), autoColumns(days.length), footer, context, "flow");
}

function renderMonths(
  days: DayEntry[],
  weekStart: number,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const months = groupByMonth(days, weekStart);
  const showWeekdays = months.length === 1;
  const beside = context.landscape && months.length === 1;
  const fitted = fitMonthsGrid({
    area: context.area,
    screenWidth: context.area.width,
    scale: context.scale,
    count: months.length,
    widthRatio: context.landscape ? landscapeWidthRatio(context.widthRatio) : context.widthRatio,
    dotRatio: context.dotRatio,
    footerLines: beside ? 0 : footerLineCount(footer, context),
    landscape: context.landscape,
  });
  const grid = beside ? { ...fitted, ...besideFooter(fitted.width, footer, context) } : fitted;

  return [
    ...months.flatMap((month, monthIndex) => {
      const blockX = grid.x + (monthIndex % grid.blocksPerRow) * (grid.blockWidth + grid.blockGapX);
      const blockY =
        grid.y + Math.floor(monthIndex / grid.blocksPerRow) * (grid.blockHeight + grid.blockGapY);
      const cellsTop = blockY + grid.titleSize + grid.titleGap;
      const firstDay = Number(month.days[0].date.slice(8, 10)) - 1;

      return [
        ...(showWeekdays
          ? Array.from({ length: 7 }, (_, column) => (
              <div
                key={`weekday-${column}`}
                style={{
                  position: "absolute",
                  display: "flex",
                  justifyContent: "center",
                  left: blockX + column * grid.pitch,
                  top: blockY,
                  width: grid.dot,
                  height: grid.titleSize,
                  fontSize: grid.titleSize,
                  lineHeight: 1,
                  color: context.palette.muted,
                  fontWeight: 600,
                }}
              >
                {WEEKDAY_INITIALS[(column + weekStart) % 7]}
              </div>
            ))
          : [
              <div
                key={`title-${month.key}`}
                style={{
                  position: "absolute",
                  display: "flex",
                  left: blockX,
                  top: blockY,
                  width: grid.blockWidth,
                  height: grid.titleSize,
                  fontSize: grid.titleSize,
                  lineHeight: 1,
                  color: context.palette.muted,
                  fontWeight: 600,
                  letterSpacing: Math.round(grid.titleSize * 0.06),
                }}
              >
                {month.label.toUpperCase()}
              </div>,
            ]),
        ...month.days.flatMap((day, dayIndex) => {
          const slot = month.offset + firstDay + dayIndex;
          return renderCell(
            day.cell,
            {
              x: blockX + (slot % 7) * grid.pitch,
              y: cellsTop + Math.floor(slot / 7) * grid.pitch,
              size: grid.dot,
              gap: grid.gap,
            },
            context,
          );
        }),
      ];
    }),
    renderFooter(grid.footer, footer, context),
  ];
}
