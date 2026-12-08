import {
  PATTERN_CROSS,
  PATTERN_DOT_RADIUS,
  PATTERN_RINGS,
  PATTERN_SQUARES,
  PATTERN_STROKE_RATIO,
  PATTERN_WEAVE,
} from "@/constants/templates/daily-pattern/pattern";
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
  const key = `${tile.column}-${tile.row}`;
  const tones = [palette.levels[2], palette.levels[3], palette.levels[4], palette.accent];
  const tone = (offset = 0) => tones[(tile.pick + offset) % tones.length];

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
    case "petals": {
      const corner = tile.pick % 4;
      const cx = corner === 1 || corner === 2 ? x + size : x;
      const cy = corner >= 2 ? y + size : y;
      const startX = cx === x ? x + size : x;
      const endY = cy === y ? y + size : y;
      const sweep = (corner === 0 || corner === 2) ? 1 : 0;
      return [
        <path
          key={key}
          d={`M ${cx} ${cy} L ${startX} ${cy} A ${size} ${size} 0 0 ${sweep} ${cx} ${endY} Z`}
          fill={tone()}
        />,
      ];
    }
    case "weave": {
      const stripe = size * PATTERN_WEAVE.stripeRatio;
      const pitch = size / PATTERN_WEAVE.stripes;
      return Array.from({ length: PATTERN_WEAVE.stripes }, (_, index) => {
        const offset = pitch * index + (pitch - stripe) / 2;
        return (
          <rect
            key={`${key}-${index}`}
            x={flip ? x : x + offset}
            y={flip ? y + offset : y}
            width={flip ? size + 0.5 : stripe}
            height={flip ? stripe : size + 0.5}
            fill={flip ? palette.accent : palette.levels[3]}
          />
        );
      });
    }
    case "rings": {
      const count = (tile.pick % PATTERN_RINGS.maxRings) + 1;
      return Array.from({ length: count }, (_, index) => (
        <circle
          key={`${key}-${index}`}
          cx={x + half}
          cy={y + half}
          r={size * (PATTERN_RINGS.outerRatio - PATTERN_RINGS.stepRatio * index)}
          fill="none"
          stroke={tone(index)}
          strokeWidth={size * PATTERN_STROKE_RATIO.rings}
        />
      ));
    }
    case "crosses": {
      const arm = size * PATTERN_CROSS.armRatio;
      const span = size * PATTERN_CROSS.spanRatio;
      const cx = x + half;
      const cy = y + half;
      return [
        <g key={key} transform={flip ? `rotate(45 ${cx} ${cy})` : undefined}>
          <rect x={cx - span / 2} y={cy - arm / 2} width={span} height={arm} rx={arm / 4} fill={tone()} />
          <rect x={cx - arm / 2} y={cy - span / 2} width={arm} height={span} rx={arm / 4} fill={tone()} />
        </g>,
      ];
    }
    case "squares": {
      const layers = [palette.empty, palette.levels[2], palette.levels[4], palette.accent];
      const start = tile.pick % 2;
      const driftX = (tile.roll - 0.5) * 2 * size * PATTERN_SQUARES.driftRatio;
      const driftY = (((tile.pick % 7) / 6) - 0.5) * 2 * size * PATTERN_SQUARES.driftRatio;
      return Array.from({ length: PATTERN_SQUARES.layers }, (_, index) => {
        const inset = size * PATTERN_SQUARES.insetRatio * index;
        return (
          <rect
            key={`${key}-${index}`}
            x={x + inset + driftX * index}
            y={y + inset + driftY * index}
            width={size - inset * 2 + (index ? 0 : 0.5)}
            height={size - inset * 2 + (index ? 0 : 0.5)}
            fill={layers[start + index]}
          />
        );
      });
    }
    case "moons": {
      const facing = tile.pick % 4;
      const d = [
        `M ${x} ${y + half} A ${half} ${half} 0 0 1 ${x + size} ${y + half} Z`,
        `M ${x + half} ${y} A ${half} ${half} 0 0 1 ${x + half} ${y + size} Z`,
        `M ${x + size} ${y + half} A ${half} ${half} 0 0 1 ${x} ${y + half} Z`,
        `M ${x + half} ${y + size} A ${half} ${half} 0 0 1 ${x + half} ${y} Z`,
      ][facing];
      return [<path key={key} d={d} fill={tone()} />];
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
