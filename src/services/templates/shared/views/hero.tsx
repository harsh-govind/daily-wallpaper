import { HERO_LANDSCAPE_PT, HERO_PT, TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { HeroContent } from "@/types/templates/hero";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderHero(content: HeroContent, footer: FooterLine[], context: TemplateRenderContext) {
  const pt = context.landscape ? HERO_LANDSCAPE_PT : HERO_PT;
  const px = (points: number) => Math.round(points * context.scale);
  const block = fitBlock(
    context.area,
    context.scale,
    px(pt.blockHeight),
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const barWidth = Math.round(block.width * context.widthRatio * 1.2);
  const valueSize = Math.min(px(pt.valueSize), Math.round(block.width / Math.max(2, content.value.length * 0.62)));

  return [
    <div
      key="hero"
      style={{
        position: "absolute",
        left: block.x,
        top: block.y,
        width: block.width,
        height: block.height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: px(pt.stackGap),
      }}
    >
      {content.eyebrow ? (
        <div
          style={{
            display: "flex",
            fontSize: px(pt.eyebrowSize),
            color: context.palette.accent,
            fontWeight: 600,
            letterSpacing: px(1.5),
          }}
        >
          {content.eyebrow.toUpperCase()}
        </div>
      ) : null}
      <div
        style={{
          display: "flex",
          fontSize: valueSize,
          lineHeight: 1,
          fontWeight: 600,
          color: context.palette.text,
          letterSpacing: -Math.round(valueSize * 0.03),
        }}
      >
        {content.value}
      </div>
      <div style={{ display: "flex", fontSize: px(pt.labelSize), color: context.palette.muted }}>
        {content.label}
      </div>
      {content.progress !== undefined ? (
        <div
          style={{
            display: "flex",
            width: barWidth,
            height: px(pt.barHeight),
            borderRadius: px(pt.barHeight),
            backgroundColor: context.palette.empty,
            marginTop: px(pt.stackGap / 2),
          }}
        >
          <div
            style={{
              display: "flex",
              width: Math.max(px(pt.barHeight), Math.round(barWidth * content.progress)),
              height: "100%",
              borderRadius: px(pt.barHeight),
              backgroundColor: context.palette.accent,
            }}
          />
        </div>
      ) : null}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
