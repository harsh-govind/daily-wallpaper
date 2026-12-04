import { TEAM_HOURS_AXIS, TEAM_HOURS_PT } from "@/constants/templates/team-hours/grid";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { renderCell } from "@/services/templates/shared/views/cell";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { TeamRow } from "@/types/templates/team";

export function renderTeamHours(
  rows: TeamRow[],
  shared: boolean[],
  hourLabel: (hour: number) => string,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const labelWidth = px(TEAM_HOURS_PT.labelWidth);
  const axisHeight = px(TEAM_HOURS_PT.smallSize) + px(TEAM_HOURS_PT.axisGap);
  const outer = fitBlock(context.area, context.scale, context.area.height, footerLineCount(footer, context), TEXT_AREA_PT.sideMargin / 2);
  const pitch = Math.floor((outer.width - labelWidth) / 24);
  const dot = Math.max(1, Math.round(pitch * context.dotRatio));
  const rowPitch = pitch + px(TEAM_HOURS_PT.rowGap);
  const height = axisHeight + rows.length * rowPitch - px(TEAM_HOURS_PT.rowGap);
  const block = fitBlock(context.area, context.scale, height, footerLineCount(footer, context), TEXT_AREA_PT.sideMargin / 2);
  const gridLeft = block.x + Math.floor((block.width - labelWidth - pitch * 24) / 2) + labelWidth;
  const offset = Math.round((pitch - dot) / 2);

  return [
    <div key="team" style={{ position: "absolute", left: 0, top: 0, width: context.device.pxWidth, height: context.device.pxHeight, display: "flex" }}>
      {TEAM_HOURS_AXIS.map((hour) => (
        <div
          key={`axis-${hour}`}
          style={{
            position: "absolute",
            display: "flex",
            left: gridLeft + hour * pitch + offset,
            top: block.y,
            fontSize: px(TEAM_HOURS_PT.smallSize),
            color: context.palette.muted,
          }}
        >
          {hourLabel(hour)}
        </div>
      ))}
      {rows.flatMap((row, rowIndex) => {
        const top = block.y + axisHeight + rowIndex * rowPitch;
        return [
          <div
            key={`label-${rowIndex}`}
            style={{
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              left: gridLeft - labelWidth,
              top: top - px(4),
              width: labelWidth - px(8),
              height: pitch + px(8),
            }}
          >
            <div
              style={{
                display: "block",
                fontSize: px(TEAM_HOURS_PT.labelSize),
                fontWeight: 600,
                color: context.palette.text,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {row.label}
            </div>
            <div style={{ display: "flex", fontSize: px(TEAM_HOURS_PT.smallSize), color: context.palette.muted }}>{row.detail}</div>
          </div>,
          ...row.working.flatMap((working, hour) =>
            renderCell(
              {
                key: `${rowIndex}-${hour}`,
                tone: shared[hour] ? "highlight" : working ? "accent" : row.awake[hour] ? "future" : "empty",
              },
              { x: gridLeft + hour * pitch + offset, y: top + offset, size: dot, gap: pitch - dot },
              context,
            ),
          ),
        ];
      })}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
