import { TEXT_AREA_PT, TEXT_BLOCK } from "@/constants/wallpaper/grid";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { TextAlign, TextBlockContent } from "@/types/templates/text";

const ITEM_ALIGNMENT = { left: "flex-start", center: "center", right: "flex-end" } as const satisfies Record<TextAlign, string>;

function countLines(text: string, width: number, size: number, charWidth: number) {
  const charsPerLine = Math.max(1, Math.floor(width / (size * charWidth)));
  let lines = 0;

  for (const paragraph of text.split("\n")) {
    let current = 0;
    lines += 1;

    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const length = word.length + (current ? 1 : 0);

      if (current + length > charsPerLine) {
        lines += 1;
        current = word.length;
      } else {
        current += length;
      }
    }
  }

  return lines;
}

function fitFontSize(text: string, width: number, height: number, scale: number, charWidth: number, maxPt: number) {
  const max = Math.round(maxPt * scale);
  const min = Math.round(TEXT_BLOCK.minFontPt * scale);

  for (let size = max; size > min; size -= 1) {
    if (countLines(text, width, size, charWidth) * size * TEXT_BLOCK.lineHeight <= height) {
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
  const sideMargin = context.landscape
    ? Math.max(TEXT_AREA_PT.sideMargin, (context.area.width / context.scale - TEXT_BLOCK.landscapeWidthPt) / 2)
    : TEXT_AREA_PT.sideMargin;
  const block = fitBlock(context.area, context.scale, context.area.height, lines, sideMargin);
  const extras =
    (content.eyebrow ? px(TEXT_BLOCK.eyebrowPt + TEXT_BLOCK.stackGapPt) : 0) +
    (content.attribution ? px(TEXT_BLOCK.attributionPt + TEXT_BLOCK.stackGapPt) : 0);
  const available = (block.height - extras) * TEXT_BLOCK.fillRatio;
  const charWidth = serif ? TEXT_BLOCK.serifCharWidth : TEXT_BLOCK.sansCharWidth;
  const fitted = fitFontSize(content.body, block.width, available, context.scale, charWidth, context.landscape ? TEXT_BLOCK.landscapeMaxFontPt : TEXT_BLOCK.maxFontPt);
  const fontSize = Math.max(
    px(TEXT_BLOCK.minFontPt),
    Math.round(fitted * TEXT_BLOCK.sizeScale[content.size]),
  );
  const textHeight = Math.min(
    block.height,
    Math.round(countLines(content.body, block.width, fontSize, charWidth) * fontSize * TEXT_BLOCK.lineHeight + extras),
  );
  const textTop = block.y + Math.round((block.height - textHeight) / 2);

  return [
    <div
      key="text-block"
      style={{
        position: "absolute",
        left: block.x,
        top: textTop,
        width: block.width,
        height: textHeight,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: ITEM_ALIGNMENT[content.align],
        textAlign: content.align,
        gap: px(TEXT_BLOCK.stackGapPt),
      }}
    >
      {content.eyebrow ? (
        <div
          style={{
            display: "flex",
            flexShrink: 0,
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
          flexShrink: 0,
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
            flexShrink: 0,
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
