import { HERO_PT, TEXT_AREA_PT } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { HeroContent } from "@/types/templates/hero";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";

export function renderHero(content: HeroContent, footer: FooterLine[], context: TemplateRenderContext) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const block = fitBlock(
    context.area,
    context.scale,
    px(HERO_PT.blockHeight),
    footerLineCount(footer, context),
    TEXT_AREA_PT.sideMargin,
  );
  const barWidth = Math.round(block.width * context.widthRatio * 1.2);
  const valueSize = Math.min(px(HERO_PT.valueSize), Math.round(block.width / Math.max(2, content.value.length * 0.62)));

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
        gap: px(HERO_PT.stackGap),
      }}
    >
      {content.eyebrow ? (
        <div
          style={{
            display: "flex",
            fontSize: px(HERO_PT.eyebrowSize),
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
      <div style={{ display: "flex", fontSize: px(HERO_PT.labelSize), color: context.palette.muted }}>
        {content.label}
      </div>
      {content.progress !== undefined ? (
        <div
          style={{
            display: "flex",
            width: barWidth,
            height: px(HERO_PT.barHeight),
            borderRadius: px(HERO_PT.barHeight),
            backgroundColor: context.palette.empty,
            marginTop: px(HERO_PT.stackGap / 2),
          }}
        >
          <div
            style={{
              display: "flex",
              width: Math.max(px(HERO_PT.barHeight), Math.round(barWidth * content.progress)),
              height: "100%",
              borderRadius: px(HERO_PT.barHeight),
              backgroundColor: context.palette.accent,
            }}
          />
        </div>
      ) : null}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
