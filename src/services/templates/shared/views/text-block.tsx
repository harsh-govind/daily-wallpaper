import { TEXT_AREA_PT, TEXT_BLOCK } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { TextBlockContent } from "@/types/templates/text";

function fitFontSize(text: string, width: number, height: number, scale: number, charWidth: number) {
  const max = Math.round(TEXT_BLOCK.maxFontPt * scale);
  const min = Math.round(TEXT_BLOCK.minFontPt * scale);

  for (let size = max; size > min; size -= 1) {
    const charsPerLine = Math.max(1, Math.floor(width / (size * charWidth)));
    const words = text.split(/\s+/);
    let lines = 1;
    let current = 0;

    for (const word of words) {
      const length = word.length + (current ? 1 : 0);

      if (current + length > charsPerLine) {
        lines += 1;
        current = word.length;
      } else {
        current += length;
      }
    }

    if (lines * size * TEXT_BLOCK.lineHeight <= height) {
      return size;
    }
  }

  return min;
}

export function renderTextBlock(
  content: TextBlockContent,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const px = (pt: number) => Math.round(pt * context.scale);
  const serif = content.font !== "sans";
  const lines = footerLineCount(footer, context);
  const block = fitBlock(context.area, context.scale, context.area.height, lines, TEXT_AREA_PT.sideMargin);
  const extras =
    (content.eyebrow ? px(TEXT_BLOCK.eyebrowPt + TEXT_BLOCK.stackGapPt) : 0) +
    (content.attribution ? px(TEXT_BLOCK.attributionPt + TEXT_BLOCK.stackGapPt) : 0);
  const available = (block.height - extras) * TEXT_BLOCK.fillRatio;
  const fitted = fitFontSize(
    content.body,
    block.width,
    available,
    context.scale,
    serif ? TEXT_BLOCK.serifCharWidth : TEXT_BLOCK.sansCharWidth,
  );
  const fontSize = Math.max(
    px(TEXT_BLOCK.minFontPt),
    Math.round(fitted * TEXT_BLOCK.sizeScale[content.size]),
  );
  const alignItems = content.align === "center" ? "center" : "flex-start";

  return [
    <div
      key="text-block"
      style={{
        position: "absolute",
        left: block.x,
        top: block.y,
        width: block.width,
        height: block.height,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems,
        textAlign: content.align,
        gap: px(TEXT_BLOCK.stackGapPt),
      }}
    >
      {content.eyebrow ? (
        <div
          style={{
            display: "flex",
            color: context.palette.accent,
            fontSize: px(TEXT_BLOCK.eyebrowPt),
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
          color: context.palette.text,
          fontSize,
          lineHeight: TEXT_BLOCK.lineHeight,
          fontFamily: serif ? context.serifFamily : context.fontFamily,
          fontStyle: content.font === "serif-italic" ? "italic" : "normal",
        }}
      >
        {content.body}
      </div>
      {content.attribution ? (
        <div
          style={{
            display: "flex",
            color: context.palette.muted,
            fontSize: px(TEXT_BLOCK.attributionPt),
          }}
        >
          {`— ${content.attribution}`}
        </div>
      ) : null}
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
