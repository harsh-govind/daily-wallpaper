import { WEEKDAY_INITIALS } from "@/constants/templates/shared/ranges";
import { arrangeFlow, arrangeWeeks, groupByMonth } from "@/lib/templates/day-cells";
import { fitDotGrid, fitMonthsGrid } from "@/lib/wallpaper/layout";
import { renderCell } from "@/services/templates/shared/views/cell";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { DayEntry } from "@/types/templates/days";
import type { DayLayout } from "@/types/templates/ranges";
import type { FooterLine, GridCell, TemplateRenderContext } from "@/types/templates/render";

export function renderCellGrid(
  cells: GridCell[],
  columns: number,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const grid = fitDotGrid({
    area: context.area,
    screenWidth: context.device.pxWidth,
    scale: context.scale,
    count: cells.length,
    columns,
    widthRatio: context.widthRatio,
    dotRatio: context.dotRatio,
    footerLines: footerLineCount(footer, context),
  });

  return [
    ...cells.flatMap((cell, index) =>
      cell
        ? renderCell(
            cell,
            {
              x: grid.x + (index % grid.columns) * grid.pitch,
              y: grid.y + Math.floor(index / grid.columns) * grid.pitch,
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

export function autoColumns(count: number) {
  if (count <= 7) return count;
  if (count <= 31) return 7;
  if (count <= 100) return 10;
  return 15;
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

  return renderCellGrid(arrangeFlow(days), autoColumns(days.length), footer, context);
}

function renderMonths(
  days: DayEntry[],
  weekStart: number,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const months = groupByMonth(days, weekStart);
  const showWeekdays = months.length === 1;
  const grid = fitMonthsGrid({
    area: context.area,
    screenWidth: context.device.pxWidth,
    scale: context.scale,
    count: months.length,
    widthRatio: context.widthRatio,
    dotRatio: context.dotRatio,
    footerLines: footerLineCount(footer, context),
  });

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
