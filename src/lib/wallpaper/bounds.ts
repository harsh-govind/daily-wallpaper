import { isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

import { CONTENT_BOUNDS, CONTENT_PANEL_PT } from "@/constants/wallpaper/backdrop";
import type { TemplateRenderContext } from "@/types/templates/render";
import type { Rect } from "@/types/wallpaper/layout";

type StyledProps = { style?: CSSProperties; children?: ReactNode };

function flatten(node: ReactNode): ReactElement<StyledProps>[] {
  if (Array.isArray(node)) {
    return node.flatMap(flatten);
  }

  return isValidElement<StyledProps>(node) ? [node] : [];
}

function numeric(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(textOf).join("");
  }

  return isValidElement<StyledProps>(node) ? textOf(node.props.children) : "";
}

function footerRect(element: ReactElement<StyledProps>): Rect | null {
  const left = numeric(element.props.style?.left) ?? 0;
  const span = numeric(element.props.style?.width) ?? 0;
  const top = numeric(element.props.style?.top);
  const lines = flatten(element.props.children);

  if (top === null || !lines.length) {
    return null;
  }

  let width = 0;
  let height = 0;

  for (const line of lines) {
    const fontSize = numeric(line.props.style?.fontSize) ?? 0;
    width = Math.max(width, textOf(line.props.children).length * fontSize * CONTENT_BOUNDS.textWidthRatio);
    height += fontSize + (numeric(line.props.style?.marginTop) ?? 0);
  }

  const x = element.props.style?.alignItems === "flex-start" ? left : left + (span - width) / 2;

  return { x: Math.round(x), y: top, width: Math.round(width), height: Math.round(height) };
}

function elementRect(element: ReactElement<StyledProps>): Rect | null {
  if (element.key === "footer") {
    return footerRect(element);
  }

  const style = element.props.style;
  const x = numeric(style?.left);
  const y = numeric(style?.top);
  const width = numeric(style?.width);
  const height = numeric(style?.height);

  return style?.position === "absolute" && x !== null && y !== null && width !== null && height !== null
    ? { x, y, width, height }
    : null;
}

export function contentPanelRect(content: ReactNode, context: TemplateRenderContext): Rect | null {
  const { device, scale } = context;
  const rects = flatten(content)
    .map(elementRect)
    .filter((rect): rect is Rect => rect !== null && rect.width > 0 && rect.height > 0);

  if (!rects.length) {
    return null;
  }

  const left = Math.min(...rects.map((rect) => rect.x));
  const top = Math.min(...rects.map((rect) => rect.y));
  const right = Math.max(...rects.map((rect) => rect.x + rect.width));
  const bottom = Math.max(...rects.map((rect) => rect.y + rect.height));

  if (bottom - top >= device.pxHeight * CONTENT_BOUNDS.fullScreenRatio) {
    return null;
  }

  const padding = Math.round(CONTENT_PANEL_PT.padding[device.kind] * scale);
  const x = Math.max(0, left - padding);
  const y = Math.max(0, top - padding);

  return {
    x,
    y,
    width: Math.min(device.pxWidth, right + padding) - x,
    height: Math.min(device.pxHeight, bottom + padding) - y,
  };
}
