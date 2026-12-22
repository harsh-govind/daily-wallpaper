import { SUN_DIAL_LABEL_HOURS, SUN_DIAL_PT } from "@/constants/templates/sun-dial/dial";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { dialArcPath, dialPoint } from "@/lib/templates/dial";
import { fitBlock } from "@/lib/wallpaper/layout";
import { besideFooter, footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { SunDialContent } from "@/types/templates/sun-dial";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderSunDial(content: SunDialContent, footer: FooterLine[], context: TemplateRenderContext) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const maxDiameter = context.landscape
    ? Math.min(px(SUN_DIAL_PT.landscapeDiameter), context.area.height)
    : Math.min(px(SUN_DIAL_PT.maxDiameter), Math.round(context.area.width * 0.8));
  const block = fitBlock(context.area, context.scale, maxDiameter, context.landscape ? 0 : footerLineCount(footer, context), TEXT_AREA_PT.sideMargin);
  const diameter = Math.min(maxDiameter, block.height);
  const center = diameter / 2;
  const ring = px(SUN_DIAL_PT.ringWidth);
  const radius = center - ring / 2;
  const tickOuter = radius - ring / 2 - px(4);
  const labelRadius = tickOuter - px(SUN_DIAL_PT.majorTickLength) - px(SUN_DIAL_PT.hourLabelSize);
  const beside = context.landscape ? besideFooter(diameter, footer, context) : null;
  const left = beside?.x ?? block.x + Math.round((block.width - diameter) / 2);
  const top = block.y + Math.round((block.height - diameter) / 2);
  const step = content.hourMarks ? 24 / content.hourMarks : 0;
  const ticks = step ? Array.from({ length: content.hourMarks }, (_, index) => index * step) : [];
  const labelSize = px(SUN_DIAL_PT.hourLabelSize);
  const hourLabel = (hour: number) =>
    content.hour12 ? `${hour % 12 || 12}${hour < 12 ? "a" : "p"}` : String(hour).padStart(2, "0");

  return [
    <div key="dial" style={{ position: "absolute", left, top, width: diameter, height: diameter, display: "flex" }}>
      <svg width={diameter} height={diameter} viewBox={`0 0 ${diameter} ${diameter}`}>
        <circle cx={center} cy={center} r={radius} fill="none" stroke={context.palette.empty} strokeWidth={ring} />
        {content.arcs.map((arc, index) => (
          <path
            key={`arc-${index}`}
            d={dialArcPath(arc.from, arc.to, radius, center)}
            fill="none"
            stroke={arc.color}
            strokeWidth={ring}
          />
        ))}
        {ticks.map((hour) => {
          const major = hour % 6 === 0;
          const outer = dialPoint(hour * 60, tickOuter, center);
          const inner = dialPoint(hour * 60, tickOuter - px(major ? SUN_DIAL_PT.majorTickLength : SUN_DIAL_PT.tickLength), center);

          return (
            <line
              key={`tick-${hour}`}
              x1={outer.x}
              y1={outer.y}
              x2={inner.x}
              y2={inner.y}
              stroke={major ? context.palette.text : context.palette.muted}
              strokeWidth={px(SUN_DIAL_PT.tickWidth)}
              strokeLinecap="round"
            />
          );
        })}
        {content.markers.map((minutes) => {
          const point = dialPoint(minutes, radius, center);
          return (
            <circle
              key={`marker-${minutes}`}
              cx={point.x}
              cy={point.y}
              r={px(SUN_DIAL_PT.markerRadius)}
              fill={context.palette.text}
              stroke={context.palette.background}
              strokeWidth={px(2)}
            />
          );
        })}
      </svg>
      {content.hourMarks
        ? SUN_DIAL_LABEL_HOURS.map((hour) => {
            const point = dialPoint(hour * 60, labelRadius, center);
            return (
              <div
                key={`label-${hour}`}
                style={{
                  position: "absolute",
                  left: point.x - labelSize * 1.5,
                  top: point.y - labelSize / 2,
                  width: labelSize * 3,
                  height: labelSize,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: labelSize,
                  color: context.palette.muted,
                }}
              >
                {hourLabel(hour)}
              </div>
            );
          })
        : null}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: diameter,
          height: diameter,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: px(4),
        }}
      >
        <div style={{ display: "flex", fontSize: px(SUN_DIAL_PT.centerValueSize), fontWeight: 600, color: context.palette.text }}>
          {content.centerValue}
        </div>
        <div style={{ display: "flex", fontSize: px(SUN_DIAL_PT.centerLabelSize), color: context.palette.muted }}>
          {content.centerLabel}
        </div>
      </div>
    </div>,
    renderFooter(beside?.footer ?? block.footer, footer, context),
  ];
}
