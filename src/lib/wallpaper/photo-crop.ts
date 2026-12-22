import type { Rect } from "@/types/wallpaper/layout";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function photoCrop(photo: { width: number; height: number }, screen: { width: number; height: number }, focusX: number, focusY: number): Rect {
  const scale = Math.max(screen.width / photo.width, screen.height / photo.height);
  const width = clamp(Math.round(screen.width / scale), 1, photo.width);
  const height = clamp(Math.round(screen.height / scale), 1, photo.height);

  return {
    x: Math.round((photo.width - width) * (clamp(focusX, 0, 100) / 100)),
    y: Math.round((photo.height - height) * (clamp(focusY, 0, 100) / 100)),
    width,
    height,
  };
}
