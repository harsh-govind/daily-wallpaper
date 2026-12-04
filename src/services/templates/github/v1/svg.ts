export function createSVG(width: number, height: number, content: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap');
    </style>
  </defs>
    ${content}
</svg>`;
}

export function createSvg(width: number, height: number, content: string) {
  return createSVG(width, height, content);
}

export function rect(
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string,
  rx = 0,
) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" rx="${rx}" />`;
}

export function circle(cx: number, cy: number, r: number, fill: string) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" />`;
}

export function group(content: string, transform = "") {
  const transformAttr = transform ? ` transform="${transform}"` : "";

  return `<g${transformAttr}>${content}</g>`;
}

export function arc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  stroke: string,
  strokeWidth: number,
) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
  const d = ["M", start.x, start.y, "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(
    " ",
  );

  return `<path d="${d}" stroke="${stroke}" stroke-width="${strokeWidth}" fill="none" stroke-linecap="round" />`;
}

export function text(
  x: number,
  y: number,
  content: string,
  options: {
    dominantBaseline?: string;
    escape?: boolean;
    fill?: string;
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: string;
    textAnchor?: string;
  } = {},
) {
  const {
    dominantBaseline = "auto",
    escape = true,
    fill = "#ffffff",
    fontFamily = "Inter, sans-serif",
    fontSize = 16,
    fontWeight = "400",
    textAnchor = "start",
  } = options;
  const inner = escape ? escapeXml(content) : content;

  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${fontSize}" font-weight="${fontWeight}" font-family="${fontFamily}" text-anchor="${textAnchor}" dominant-baseline="${dominantBaseline}">${inner}</text>`;
}

export function parseColor(hex: string) {
  let normalizedHex = hex.replace("#", "");

  if (normalizedHex.length === 3) {
    normalizedHex = normalizedHex
      .split("")
      .map((character) => character + character)
      .join("");
  }

  if (!/^[0-9A-Fa-f]{6}$/.test(normalizedHex)) {
    return "#111114";
  }

  return `#${normalizedHex}`;
}

export function adjustColor(hex: string, percent: number) {
  const normalizedHex = hex.replace("#", "");
  const numberValue = Number.parseInt(normalizedHex, 16);
  const red = Math.min(255, Math.max(0, (numberValue >> 16) + Math.round((255 * percent) / 100)));
  const green = Math.min(
    255,
    Math.max(0, ((numberValue >> 8) & 0x00ff) + Math.round((255 * percent) / 100)),
  );
  const blue = Math.min(255, Math.max(0, (numberValue & 0x0000ff) + Math.round((255 * percent) / 100)));

  return `#${((1 << 24) + (red << 16) + (green << 8) + blue).toString(16).slice(1)}`;
}

export function colorWithAlpha(hex: string, alpha: number) {
  const normalizedHex = hex.replace("#", "");
  const red = Number.parseInt(normalizedHex.substring(0, 2), 16);
  const green = Number.parseInt(normalizedHex.substring(2, 4), 16);
  const blue = Number.parseInt(normalizedHex.substring(4, 6), 16);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function polarToCartesian(cx: number, cy: number, radius: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;

  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

function escapeXml(value: string) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
