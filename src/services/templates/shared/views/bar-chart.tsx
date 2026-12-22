import { BAR_CHART_PT } from "@/constants/templates/shared/charts";
import { TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { BarChartContent } from "@/types/templates/charts";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderBarChart(content: BarChartContent, footer: FooterLine[], context: TemplateRenderContext) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const labelSize = px(BAR_CHART_PT.labelSize);
  const labelBand = labelSize + px(BAR_CHART_PT.labelGap);
  const block = fitBlock(
    context.area,
    context.scale,
    px(context.landscape ? BAR_CHART_PT.landscapeHeight : BAR_CHART_PT.height) + labelBand,
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const plotHeight = block.height - labelBand;
  const pitch = block.width / Math.max(1, content.bars.length);
  const barWidth = Math.max(1, pitch * (1 - BAR_CHART_PT.barGapRatio));
  const radius = Math.min(barWidth / 2, px(3));
  const thresholdY = content.threshold ? plotHeight * (1 - Math.min(1, content.threshold.ratio)) : null;

  return [
    <div key="chart" style={{ position: "absolute", left: block.x, top: block.y, width: block.width, height: block.height, display: "flex" }}>
      {content.bars.map((bar, index) => {
        const height = Math.max(px(2), Math.round(plotHeight * Math.min(1, Math.max(0, bar.ratio))));
        return (
          <div
            key={bar.key}
            style={{
              position: "absolute",
              display: "flex",
              left: Math.round(index * pitch + (pitch - barWidth) / 2),
              top: plotHeight - height,
              width: Math.round(barWidth),
              height,
              borderRadius: radius,
              backgroundColor: bar.color,
              opacity: bar.faded ? 0.45 : 1,
            }}
          />
        );
      })}
      {content.marker !== undefined ? (
        <div
          style={{
            position: "absolute",
            display: "flex",
            left: Math.round(content.marker * pitch + pitch / 2) - px(1),
            top: 0,
            width: px(2),
            height: plotHeight,
            backgroundColor: context.palette.text,
            opacity: 0.6,
          }}
        />
      ) : null}
      {thresholdY !== null && content.threshold ? (
        <div style={{ position: "absolute", left: 0, top: thresholdY, width: block.width, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: block.width, height: px(BAR_CHART_PT.thresholdWidth), backgroundColor: context.palette.text, opacity: 0.7 }} />
          <div style={{ display: "flex", marginTop: px(4), fontSize: px(BAR_CHART_PT.valueSize), color: context.palette.text }}>
            {content.threshold.label}
          </div>
        </div>
      ) : null}
      {content.labels.map((label) => (
        <div
          key={`label-${label.index}`}
          style={{
            position: "absolute",
            display: "flex",
            left: Math.round(label.index * pitch),
            top: plotHeight + px(BAR_CHART_PT.labelGap),
            fontSize: labelSize,
            color: context.palette.muted,
          }}
        >
          {label.text}
        </div>
      ))}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
