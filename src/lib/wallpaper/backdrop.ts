import { BACKDROP_TUNING as T, CONTENT_PANEL_PT, GRAIN } from "@/constants/wallpaper/backdrop";
import { mixColors, withAlpha } from "@/lib/wallpaper/colors";
import type { Palette } from "@/types/templates/render";
import type { Rect } from "@/types/wallpaper/layout";
import type { BackdropLayer, BackdropStyle } from "@/types/wallpaper/backdrop";

const fade = (color: string, alpha: number) => withAlpha(color, Math.min(1, Math.max(0, alpha)));

export function backdropLayers(
  style: BackdropStyle,
  intensity: number,
  palette: Palette,
  focusY: number,
): BackdropLayer[] {
  const t = Math.min(1, Math.max(0, intensity / 100));
  const { background: bg, accent } = palette;
  const focus = `${Math.round(focusY * 100)}%`;

  switch (style) {
    case "gradient":
      return [
        {
          key: "gradient",
          backgroundImage: `linear-gradient(180deg, ${mixColors(bg, accent, T.gradientMix * t)} 0%, ${bg} 55%, ${mixColors(bg, palette.levels[2], T.gradientMix * t * 0.6)} 100%)`,
        },
      ];
    case "glow":
      return [
        {
          key: "glow",
          backgroundImage: `radial-gradient(circle at 50% ${focus}, ${fade(accent, T.glowAlpha * t)} 0%, ${fade(accent, 0)} ${Math.round(T.glowRadius * 100)}%)`,
        },
      ];
    case "aurora":
      return [
        {
          key: "aurora-a",
          backgroundImage: `radial-gradient(circle at 15% 10%, ${fade(accent, T.auroraAlpha * t)} 0%, ${fade(accent, 0)} 55%)`,
        },
        {
          key: "aurora-b",
          backgroundImage: `radial-gradient(circle at 90% 35%, ${fade(palette.levels[3], T.auroraAlpha * t * 0.9)} 0%, ${fade(palette.levels[3], 0)} 50%)`,
        },
        {
          key: "aurora-c",
          backgroundImage: `radial-gradient(circle at 30% 95%, ${fade(palette.levels[2], T.auroraAlpha * t * 0.8)} 0%, ${fade(palette.levels[2], 0)} 55%)`,
        },
      ];
    case "horizon":
      return [
        {
          key: "horizon",
          backgroundImage: `linear-gradient(180deg, ${bg} 0%, ${bg} 45%, ${mixColors(bg, palette.levels[2], T.horizonMix * t * 0.5)} 75%, ${mixColors(bg, accent, T.horizonMix * t)} 100%)`,
        },
      ];
    case "vignette":
      return [
        {
          key: "vignette-lift",
          backgroundImage: `radial-gradient(circle at 50% ${focus}, ${fade(palette.text, T.vignetteLift * t)} 0%, ${fade(palette.text, 0)} 60%)`,
        },
        {
          key: "vignette",
          backgroundImage: `radial-gradient(circle at 50% ${focus}, ${fade("#000000", 0)} 45%, ${fade("#000000", T.vignetteAlpha * t)} 100%)`,
        },
      ];
    case "pattern":
    case "solid":
      return [];
  }
}

export function grainDataUri(width: number, height: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="${GRAIN.baseFrequency}" numOctaves="${GRAIN.octaves}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function patternOpacity(intensity: number, min: number, max: number) {
  return min + (max - min) * Math.min(1, Math.max(0, intensity / 100));
}

function inset(rect: Rect, x: number, y: number): Rect {
  return { x: rect.x + x, y: rect.y + y, width: rect.width - x * 2, height: rect.height - y * 2 };
}

export function contentPanelRect(safeZone: Rect, scale: number): Rect {
  return inset(safeZone, Math.round(CONTENT_PANEL_PT.marginX * scale), Math.round(CONTENT_PANEL_PT.marginY * scale));
}

export function panelContentArea(panel: Rect, scale: number): Rect {
  return inset(panel, Math.round(CONTENT_PANEL_PT.paddingX * scale), Math.round(CONTENT_PANEL_PT.paddingY * scale));
}
