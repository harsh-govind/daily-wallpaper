import { DAYLIGHT_AXIS_HOURS, DAYLIGHT_CHART_PT } from "@/constants/templates/daylight/chart";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { DaylightSpan } from "@/types/templates/daylight";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderDaylight(
  spans: DaylightSpan[],
  todayKey: string,
  showTwilight: boolean,
  hour12: boolean,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const labelSize = px(DAYLIGHT_CHART_PT.axisLabelSize);
  const labelWidth = labelSize * 3;
  const block = fitBlock(
    context.area,
    context.scale,
    px(DAYLIGHT_CHART_PT.height),
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const plotWidth = Math.floor(Math.min(block.width - labelWidth, context.area.width * context.widthRatio * 1.25));
  const pitch = plotWidth / spans.length;
  const barWidth = Math.max(1, pitch * (1 - DAYLIGHT_CHART_PT.barGapRatio * (1 - context.dotRatio) * 4));
  const height = block.height;
  const plotX = block.x - context.area.x + Math.floor((block.width - plotWidth - labelWidth) / 2) + labelWidth;
  const y = (minutes: number) => (Math.min(1440, Math.max(0, minutes)) / 1440) * height;
  const toneFor = (date: string) =>
    date === todayKey ? context.palette.text : date < todayKey ? context.palette.accent : context.palette.levels[2];
  const hourLabel = (hour: number) =>
    hour12 ? `${hour % 12 || 12}${hour < 12 || hour === 24 ? "a" : "p"}` : String(hour).padStart(2, "0");

  return [
    <div
      key="daylight"
      style={{ position: "absolute", left: context.area.x, top: block.y, width: context.area.width, height, display: "flex" }}
    >
      <svg width={context.area.width} height={height} viewBox={`0 0 ${context.area.width} ${height}`}>
        {DAYLIGHT_AXIS_HOURS.map((hour) => (
          <rect
            key={`axis-${hour}`}
            x={plotX}
            y={Math.min(height - 1, y(hour * 60))}
            width={plotWidth}
            height={Math.max(1, Math.round(context.scale * 0.5))}
            fill={context.palette.empty}
          />
        ))}
        {showTwilight
          ? spans.map((span, index) => (
              <rect
                key={`t-${span.date}`}
                x={plotX + index * pitch}
                y={y(span.twilightStart)}
                width={barWidth}
                height={Math.max(0, y(span.twilightEnd) - y(span.twilightStart))}
                fill={context.palette.future}
              />
            ))
          : null}
        {spans.map((span, index) => (
          <rect
            key={span.date}
            x={plotX + index * pitch - (span.date === todayKey ? pitch : 0)}
            y={y(span.start)}
            width={span.date === todayKey ? Math.max(barWidth, pitch * 3) : barWidth}
            height={Math.max(0, y(span.end) - y(span.start))}
            fill={toneFor(span.date)}
          />
        ))}
      </svg>
      {DAYLIGHT_AXIS_HOURS.map((hour) => (
        <div
          key={`label-${hour}`}
          style={{
            position: "absolute",
            left: plotX - labelWidth,
            top: Math.min(height - labelSize, Math.max(0, y(hour * 60) - labelSize / 2)),
            width: labelWidth - px(DAYLIGHT_CHART_PT.axisGap),
            display: "flex",
            justifyContent: "flex-end",
            fontSize: labelSize,
            color: context.palette.muted,
          }}
        >
          {hourLabel(hour)}
        </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
