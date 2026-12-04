import { PATTERN_DOT_RADIUS, PATTERN_STROKE_RATIO } from "@/constants/templates/daily-pattern/pattern";
import { fitBlock } from "@/lib/wallpaper/layout";
import { footerLineCount, renderFooter } from "@/services/templates/shared/views/footer";
import type { PatternStyle, PatternTile } from "@/types/templates/pattern";
import type { FooterLine, TemplateRenderContext } from "@/types/templates/render";
import type { Rect } from "@/types/wallpaper/layout";

function tileShapes(style: PatternStyle, tile: PatternTile, size: number, context: TemplateRenderContext) {
  const x = tile.column * size;
  const y = tile.row * size;
  const half = size / 2;
  const { palette } = context;
  const flip = tile.roll < 0.5;

  switch (style) {
    case "truchet": {
      const stroke = size * PATTERN_STROKE_RATIO.truchet;
      const paths = flip
        ? [
            `M ${x + half} ${y} A ${half} ${half} 0 0 1 ${x} ${y + half}`,
            `M ${x + half} ${y + size} A ${half} ${half} 0 0 1 ${x + size} ${y + half}`,
          ]
        : [
            `M ${x + half} ${y} A ${half} ${half} 0 0 0 ${x + size} ${y + half}`,
            `M ${x + half} ${y + size} A ${half} ${half} 0 0 0 ${x} ${y + half}`,
          ];
      return paths.map((d, index) => (
        <path key={`${tile.column}-${tile.row}-${index}`} d={d} fill="none" stroke={palette.accent} strokeWidth={stroke} strokeLinecap="round" />
      ));
    }
    case "maze":
      return [
        <line
          key={`${tile.column}-${tile.row}`}
          x1={x}
          y1={flip ? y : y + size}
          x2={x + size}
          y2={flip ? y + size : y}
          stroke={palette.accent}
          strokeWidth={size * PATTERN_STROKE_RATIO.maze}
          strokeLinecap="round"
        />,
      ];
    case "dots": {
      const radius = size * (PATTERN_DOT_RADIUS.min + tile.roll * (PATTERN_DOT_RADIUS.max - PATTERN_DOT_RADIUS.min));
      const colors = [palette.levels[2], palette.levels[3], palette.levels[4], palette.accent];
      return [
        <circle key={`${tile.column}-${tile.row}`} cx={x + half} cy={y + half} r={radius} fill={colors[tile.pick % colors.length]} />,
      ];
    }
    case "triangles": {
      const colors = [palette.empty, palette.levels[1], palette.levels[2], palette.levels[3], palette.levels[4]];
      const points = flip
        ? `${x},${y} ${x + size},${y} ${x},${y + size}`
        : `${x + size},${y} ${x + size},${y + size} ${x},${y}`;
      return [
        <rect key={`${tile.column}-${tile.row}-bg`} x={x} y={y} width={size + 0.5} height={size + 0.5} fill={colors[(tile.pick + 1) % colors.length]} />,
        <polygon key={`${tile.column}-${tile.row}`} points={points} fill={colors[tile.pick % colors.length]} />,
      ];
    }
  }
}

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
    : { x: 0, y: block.y, width: context.area.width, height: block.height };
  const size = target.width / columns;
  const rows = fullScreen ? Math.ceil(target.height / size) : Math.max(1, Math.floor(target.height / size));
  const offsetY = (target.height - rows * size) / 2;

  return [
    <div key="pattern" style={{ position: "absolute", left: target.x, top: target.y, width: target.width, height: target.height, display: "flex" }}>
      <svg width={target.width} height={target.height} viewBox={`0 ${-offsetY} ${target.width} ${target.height}`}>
        {tiles(columns, rows).flatMap((tile) => tileShapes(style, tile, size, context))}
      </svg>
    </div>,
    renderFooter(block.footer, footer, context),
  ];
}
