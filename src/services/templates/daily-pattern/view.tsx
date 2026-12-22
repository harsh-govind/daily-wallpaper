import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import { tileShapes } from "@/services/templates/shared/views/pattern-tiles";
import type { PatternStyle, PatternTile } from "@/types/templates/pattern";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { Rect } from "@/types/wallpaper/layout";

export function renderPattern(
  style: PatternStyle,
  tiles: (columns: number, rows: number) => PatternTile[],
  columns: number,
  fullScreen: boolean,
  footer: FooterLine[],
  context: TemplateRenderContext,
) {
  const block = fitBlock(context.area, context.scale, context.area.height, footerLineCount(footer, context), 0);
  const target: Rect = fullScreen
    ? { x: 0, y: 0, width: context.device.pxWidth, height: context.device.pxHeight }
    : { x: context.area.x, y: block.y, width: context.area.width, height: block.height };
  const across = context.landscape ? Math.round((columns * target.width) / target.height) : columns;
  const size = target.width / across;
  const rows = fullScreen ? Math.ceil(target.height / size) : Math.max(1, Math.floor(target.height / size));
  const offsetY = (target.height - rows * size) / 2;

  return [
    <div key="pattern" style={{ position: "absolute", left: target.x, top: target.y, width: target.width, height: target.height, display: "flex" }}>
      <svg width={target.width} height={target.height} viewBox={`0 ${-offsetY} ${target.width} ${target.height}`}>
        {tiles(across, rows).flatMap((tile) => tileShapes(style, tile, size, context))}
      </svg>
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
